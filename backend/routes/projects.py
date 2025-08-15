from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
from ..models.project import Project, ProjectCreate, ProjectUpdate, ProjectResponse
from ..auth.dependencies import get_current_user, get_admin_user
from ..database import db
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/projects", tags=["Projects"])

@router.get("/", response_model=List[ProjectResponse])
async def get_projects(
    type: Optional[str] = Query(None, description="Filter by project type"),
    location: Optional[str] = Query(None, description="Filter by location"),
    year: Optional[str] = Query(None, description="Filter by year"),
    status: Optional[str] = Query(None, description="Filter by status"),
    visible_only: bool = Query(True, description="Only show visible projects"),
    skip: int = Query(0, ge=0, description="Number of projects to skip"),
    limit: int = Query(100, ge=1, le=100, description="Maximum number of projects to return")
):
    """Get all projects with optional filters"""
    try:
        # Build filter query
        filter_query = {}
        
        if visible_only:
            filter_query["is_visible"] = True
        
        if type:
            filter_query["type"] = type
        
        if location:
            filter_query["location"] = {"$regex": location, "$options": "i"}
        
        if year:
            filter_query["year"] = year
        
        if status:
            filter_query["status"] = status
        
        # Get projects from database
        cursor = db.projects.find(filter_query).sort("created_at", -1).skip(skip).limit(limit)
        projects = await cursor.to_list(length=limit)
        
        return [ProjectResponse(**project) for project in projects]
        
    except Exception as e:
        logger.error(f"Error fetching projects: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch projects"
        )

@router.get("/{project_id}", response_model=ProjectResponse)
async def get_project(project_id: str):
    """Get a specific project by ID"""
    try:
        project = await db.projects.find_one({"id": project_id})
        
        if not project:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Project not found"
            )
        
        return ProjectResponse(**project)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching project {project_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch project"
        )

@router.post("/", response_model=ProjectResponse)
async def create_project(
    project_data: ProjectCreate,
    current_user = Depends(get_admin_user)
):
    """Create a new project (Admin only)"""
    try:
        # Create project object
        project = Project(**project_data.dict())
        
        # Insert into database
        await db.projects.insert_one(project.dict())
        
        logger.info(f"Project created: {project.name} by user {current_user.username}")
        return ProjectResponse(**project.dict())
        
    except Exception as e:
        logger.error(f"Error creating project: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create project"
        )

@router.put("/{project_id}", response_model=ProjectResponse)
async def update_project(
    project_id: str,
    project_update: ProjectUpdate,
    current_user = Depends(get_admin_user)
):
    """Update a project (Admin only)"""
    try:
        # Check if project exists
        existing_project = await db.projects.find_one({"id": project_id})
        if not existing_project:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Project not found"
            )
        
        # Prepare update data
        update_data = {}
        for field, value in project_update.dict(exclude_unset=True).items():
            if value is not None:
                update_data[field] = value
        
        if update_data:
            update_data["updated_at"] = datetime.utcnow()
            
            # Update project in database
            await db.projects.update_one(
                {"id": project_id},
                {"$set": update_data}
            )
        
        # Return updated project
        updated_project = await db.projects.find_one({"id": project_id})
        
        logger.info(f"Project updated: {project_id} by user {current_user.username}")
        return ProjectResponse(**updated_project)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating project {project_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to update project"
        )

@router.delete("/{project_id}")
async def delete_project(
    project_id: str,
    current_user = Depends(get_admin_user)
):
    """Delete a project (Admin only)"""
    try:
        # Check if project exists
        project = await db.projects.find_one({"id": project_id})
        if not project:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Project not found"
            )
        
        # Delete project
        await db.projects.delete_one({"id": project_id})
        
        # Also delete related testimonials
        await db.testimonials.delete_many({"project_id": project_id})
        
        logger.info(f"Project deleted: {project_id} by user {current_user.username}")
        return {"message": "Project deleted successfully"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting project {project_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to delete project"
        )

@router.put("/{project_id}/visibility")
async def toggle_project_visibility(
    project_id: str,
    is_visible: bool,
    current_user = Depends(get_admin_user)
):
    """Toggle project visibility (Admin only)"""
    try:
        # Check if project exists
        project = await db.projects.find_one({"id": project_id})
        if not project:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Project not found"
            )
        
        # Update visibility
        await db.projects.update_one(
            {"id": project_id},
            {"$set": {"is_visible": is_visible, "updated_at": datetime.utcnow()}}
        )
        
        logger.info(f"Project visibility updated: {project_id} -> {is_visible} by user {current_user.username}")
        return {"message": f"Project visibility set to {is_visible}"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating project visibility {project_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to update project visibility"
        )

@router.get("/stats/overview")
async def get_projects_stats(current_user = Depends(get_admin_user)):
    """Get projects statistics (Admin only)"""
    try:
        # Total projects
        total_projects = await db.projects.count_documents({})
        
        # Visible projects
        visible_projects = await db.projects.count_documents({"is_visible": True})
        
        # Projects by type
        pipeline = [
            {"$group": {"_id": "$type", "count": {"$sum": 1}}}
        ]
        projects_by_type = await db.projects.aggregate(pipeline).to_list(length=None)
        
        # Projects by status
        pipeline = [
            {"$group": {"_id": "$status", "count": {"$sum": 1}}}
        ]
        projects_by_status = await db.projects.aggregate(pipeline).to_list(length=None)
        
        # Recent projects (last 30 days)
        from datetime import datetime, timedelta
        thirty_days_ago = datetime.utcnow() - timedelta(days=30)
        recent_projects = await db.projects.count_documents({
            "created_at": {"$gte": thirty_days_ago}
        })
        
        return {
            "total_projects": total_projects,
            "visible_projects": visible_projects,
            "hidden_projects": total_projects - visible_projects,
            "projects_by_type": {item["_id"]: item["count"] for item in projects_by_type},
            "projects_by_status": {item["_id"]: item["count"] for item in projects_by_status},
            "recent_projects": recent_projects
        }
        
    except Exception as e:
        logger.error(f"Error fetching projects stats: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch projects statistics"
        )
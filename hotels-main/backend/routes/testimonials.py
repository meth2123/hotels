from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
from ..models.testimonial import Testimonial, TestimonialCreate, TestimonialUpdate, TestimonialResponse
from ..auth.dependencies import get_current_user, get_admin_user
from ..database import db
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/testimonials", tags=["Testimonials"])

@router.get("/", response_model=List[TestimonialResponse])
async def get_testimonials(
    project_id: Optional[str] = Query(None, description="Filter by project ID"),
    visible_only: bool = Query(True, description="Only show visible testimonials"),
    skip: int = Query(0, ge=0, description="Number of testimonials to skip"),
    limit: int = Query(50, ge=1, le=100, description="Maximum number of testimonials to return")
):
    """Get all testimonials with optional filters"""
    try:
        # Build filter query
        filter_query = {}
        
        if visible_only:
            filter_query["is_visible"] = True
        
        if project_id:
            filter_query["project_id"] = project_id
        
        # Get testimonials from database
        cursor = db.testimonials.find(filter_query).sort("created_at", -1).skip(skip).limit(limit)
        testimonials = await cursor.to_list(length=limit)
        
        return [TestimonialResponse(**testimonial) for testimonial in testimonials]
        
    except Exception as e:
        logger.error(f"Error fetching testimonials: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch testimonials"
        )

@router.get("/{testimonial_id}", response_model=TestimonialResponse)
async def get_testimonial(testimonial_id: str):
    """Get a specific testimonial by ID"""
    try:
        testimonial = await db.testimonials.find_one({"id": testimonial_id})
        
        if not testimonial:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Testimonial not found"
            )
        
        return TestimonialResponse(**testimonial)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching testimonial {testimonial_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch testimonial"
        )

@router.post("/", response_model=TestimonialResponse)
async def create_testimonial(
    testimonial_data: TestimonialCreate,
    current_user = Depends(get_admin_user)
):
    """Create a new testimonial (Admin only)"""
    try:
        # If project_id is provided, verify project exists
        if testimonial_data.project_id:
            project = await db.projects.find_one({"id": testimonial_data.project_id})
            if not project:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Project not found"
                )
        
        # Create testimonial object
        testimonial = Testimonial(**testimonial_data.dict())
        
        # Insert into database
        await db.testimonials.insert_one(testimonial.dict())
        
        logger.info(f"Testimonial created: {testimonial.name} by user {current_user.username}")
        return TestimonialResponse(**testimonial.dict())
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error creating testimonial: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create testimonial"
        )

@router.put("/{testimonial_id}", response_model=TestimonialResponse)
async def update_testimonial(
    testimonial_id: str,
    testimonial_update: TestimonialUpdate,
    current_user = Depends(get_admin_user)
):
    """Update a testimonial (Admin only)"""
    try:
        # Check if testimonial exists
        existing_testimonial = await db.testimonials.find_one({"id": testimonial_id})
        if not existing_testimonial:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Testimonial not found"
            )
        
        # If project_id is being updated, verify project exists
        if testimonial_update.project_id:
            project = await db.projects.find_one({"id": testimonial_update.project_id})
            if not project:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Project not found"
                )
        
        # Prepare update data
        update_data = {}
        for field, value in testimonial_update.dict(exclude_unset=True).items():
            if value is not None:
                update_data[field] = value
        
        if update_data:
            update_data["updated_at"] = datetime.utcnow()
            
            # Update testimonial in database
            await db.testimonials.update_one(
                {"id": testimonial_id},
                {"$set": update_data}
            )
        
        # Return updated testimonial
        updated_testimonial = await db.testimonials.find_one({"id": testimonial_id})
        
        logger.info(f"Testimonial updated: {testimonial_id} by user {current_user.username}")
        return TestimonialResponse(**updated_testimonial)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating testimonial {testimonial_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to update testimonial"
        )

@router.delete("/{testimonial_id}")
async def delete_testimonial(
    testimonial_id: str,
    current_user = Depends(get_admin_user)
):
    """Delete a testimonial (Admin only)"""
    try:
        # Check if testimonial exists
        testimonial = await db.testimonials.find_one({"id": testimonial_id})
        if not testimonial:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Testimonial not found"
            )
        
        # Delete testimonial
        await db.testimonials.delete_one({"id": testimonial_id})
        
        logger.info(f"Testimonial deleted: {testimonial_id} by user {current_user.username}")
        return {"message": "Testimonial deleted successfully"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting testimonial {testimonial_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to delete testimonial"
        )

@router.put("/{testimonial_id}/visibility")
async def toggle_testimonial_visibility(
    testimonial_id: str,
    is_visible: bool,
    current_user = Depends(get_admin_user)
):
    """Toggle testimonial visibility (Admin only)"""
    try:
        # Check if testimonial exists
        testimonial = await db.testimonials.find_one({"id": testimonial_id})
        if not testimonial:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Testimonial not found"
            )
        
        # Update visibility
        await db.testimonials.update_one(
            {"id": testimonial_id},
            {"$set": {"is_visible": is_visible, "updated_at": datetime.utcnow()}}
        )
        
        logger.info(f"Testimonial visibility updated: {testimonial_id} -> {is_visible} by user {current_user.username}")
        return {"message": f"Testimonial visibility set to {is_visible}"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating testimonial visibility {testimonial_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to update testimonial visibility"
        )
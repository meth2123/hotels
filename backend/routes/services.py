from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
from ..models.service import Service, ServiceCreate, ServiceUpdate, ServiceResponse
from ..auth.dependencies import get_current_user, get_admin_user
from ..database import db
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/services", tags=["Services"])

@router.get("/", response_model=List[ServiceResponse])
async def get_services(
    active_only: bool = Query(True, description="Only show active services"),
    skip: int = Query(0, ge=0, description="Number of services to skip"),
    limit: int = Query(50, ge=1, le=100, description="Maximum number of services to return")
):
    """Get all services"""
    try:
        # Build filter query
        filter_query = {}
        
        if active_only:
            filter_query["is_active"] = True
        
        # Get services from database, ordered by order field
        cursor = db.services.find(filter_query).sort("order", 1).skip(skip).limit(limit)
        services = await cursor.to_list(length=limit)
        
        return [ServiceResponse(**service) for service in services]
        
    except Exception as e:
        logger.error(f"Error fetching services: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch services"
        )

@router.get("/{service_id}", response_model=ServiceResponse)
async def get_service(service_id: str):
    """Get a specific service by ID"""
    try:
        service = await db.services.find_one({"id": service_id})
        
        if not service:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Service not found"
            )
        
        return ServiceResponse(**service)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching service {service_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch service"
        )

@router.post("/", response_model=ServiceResponse)
async def create_service(
    service_data: ServiceCreate,
    current_user = Depends(get_admin_user)
):
    """Create a new service (Admin only)"""
    try:
        # Create service object
        service = Service(**service_data.dict())
        
        # Insert into database
        await db.services.insert_one(service.dict())
        
        logger.info(f"Service created: {service.title} by user {current_user.username}")
        return ServiceResponse(**service.dict())
        
    except Exception as e:
        logger.error(f"Error creating service: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create service"
        )

@router.put("/{service_id}", response_model=ServiceResponse)
async def update_service(
    service_id: str,
    service_update: ServiceUpdate,
    current_user = Depends(get_admin_user)
):
    """Update a service (Admin only)"""
    try:
        # Check if service exists
        existing_service = await db.services.find_one({"id": service_id})
        if not existing_service:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Service not found"
            )
        
        # Prepare update data
        update_data = {}
        for field, value in service_update.dict(exclude_unset=True).items():
            if value is not None:
                update_data[field] = value
        
        if update_data:
            update_data["updated_at"] = datetime.utcnow()
            
            # Update service in database
            await db.services.update_one(
                {"id": service_id},
                {"$set": update_data}
            )
        
        # Return updated service
        updated_service = await db.services.find_one({"id": service_id})
        
        logger.info(f"Service updated: {service_id} by user {current_user.username}")
        return ServiceResponse(**updated_service)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating service {service_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to update service"
        )

@router.delete("/{service_id}")
async def delete_service(
    service_id: str,
    current_user = Depends(get_admin_user)
):
    """Delete a service (Admin only)"""
    try:
        # Check if service exists
        service = await db.services.find_one({"id": service_id})
        if not service:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Service not found"
            )
        
        # Delete service
        await db.services.delete_one({"id": service_id})
        
        logger.info(f"Service deleted: {service_id} by user {current_user.username}")
        return {"message": "Service deleted successfully"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting service {service_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to delete service"
        )

@router.put("/{service_id}/status")
async def toggle_service_status(
    service_id: str,
    is_active: bool,
    current_user = Depends(get_admin_user)
):
    """Toggle service active status (Admin only)"""
    try:
        # Check if service exists
        service = await db.services.find_one({"id": service_id})
        if not service:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Service not found"
            )
        
        # Update status
        await db.services.update_one(
            {"id": service_id},
            {"$set": {"is_active": is_active, "updated_at": datetime.utcnow()}}
        )
        
        logger.info(f"Service status updated: {service_id} -> {is_active} by user {current_user.username}")
        return {"message": f"Service status set to {'active' if is_active else 'inactive'}"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating service status {service_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to update service status"
        )
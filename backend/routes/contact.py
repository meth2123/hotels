from fastapi import APIRouter, HTTPException, status, Depends, Query
from typing import List, Optional
from ..models.contact import Contact, ContactCreate, ContactResponse, ContactStatusUpdate
from ..auth.dependencies import get_current_user, get_admin_user
from ..database import db
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/contact", tags=["Contact"])

@router.post("/", response_model=ContactResponse)
async def send_contact_message(contact_data: ContactCreate):
    """Send a contact message (Public endpoint)"""
    try:
        # Create contact object
        contact = Contact(**contact_data.dict())
        
        # Insert into database
        await db.contacts.insert_one(contact.dict())
        
        logger.info(f"Contact message received from: {contact.email}")
        return ContactResponse(**contact.dict())
        
    except Exception as e:
        logger.error(f"Error creating contact message: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to send contact message"
        )

@router.get("/", response_model=List[ContactResponse])
async def get_contact_messages(
    status_filter: Optional[str] = Query(None, description="Filter by status"),
    skip: int = Query(0, ge=0, description="Number of messages to skip"),
    limit: int = Query(50, ge=1, le=100, description="Maximum number of messages to return"),
    current_user = Depends(get_admin_user)
):
    """Get all contact messages (Admin only)"""
    try:
        # Build filter query
        filter_query = {}
        
        if status_filter:
            filter_query["status"] = status_filter
        
        # Get contacts from database
        cursor = db.contacts.find(filter_query).sort("created_at", -1).skip(skip).limit(limit)
        contacts = await cursor.to_list(length=limit)
        
        return [ContactResponse(**contact) for contact in contacts]
        
    except Exception as e:
        logger.error(f"Error fetching contact messages: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch contact messages"
        )

@router.get("/{contact_id}", response_model=ContactResponse)
async def get_contact_message(
    contact_id: str,
    current_user = Depends(get_admin_user)
):
    """Get a specific contact message by ID (Admin only)"""
    try:
        contact = await db.contacts.find_one({"id": contact_id})
        
        if not contact:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Contact message not found"
            )
        
        return ContactResponse(**contact)
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching contact message {contact_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch contact message"
        )

@router.put("/{contact_id}/status")
async def update_contact_status(
    contact_id: str,
    status_update: ContactStatusUpdate,
    current_user = Depends(get_admin_user)
):
    """Update contact message status (Admin only)"""
    try:
        # Check if contact exists
        contact = await db.contacts.find_one({"id": contact_id})
        if not contact:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Contact message not found"
            )
        
        # Validate status
        valid_statuses = ["new", "contacted", "closed"]
        if status_update.status not in valid_statuses:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid status. Must be one of: {', '.join(valid_statuses)}"
            )
        
        # Update status
        await db.contacts.update_one(
            {"id": contact_id},
            {"$set": {"status": status_update.status}}
        )
        
        logger.info(f"Contact status updated: {contact_id} -> {status_update.status} by user {current_user.username}")
        return {"message": f"Contact status updated to {status_update.status}"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating contact status {contact_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to update contact status"
        )

@router.delete("/{contact_id}")
async def delete_contact_message(
    contact_id: str,
    current_user = Depends(get_admin_user)
):
    """Delete a contact message (Admin only)"""
    try:
        # Check if contact exists
        contact = await db.contacts.find_one({"id": contact_id})
        if not contact:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Contact message not found"
            )
        
        # Delete contact
        await db.contacts.delete_one({"id": contact_id})
        
        logger.info(f"Contact message deleted: {contact_id} by user {current_user.username}")
        return {"message": "Contact message deleted successfully"}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting contact message {contact_id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to delete contact message"
        )

@router.get("/stats/overview")
async def get_contact_stats(current_user = Depends(get_admin_user)):
    """Get contact messages statistics (Admin only)"""
    try:
        # Total messages
        total_messages = await db.contacts.count_documents({})
        
        # Messages by status
        pipeline = [
            {"$group": {"_id": "$status", "count": {"$sum": 1}}}
        ]
        messages_by_status = await db.contacts.aggregate(pipeline).to_list(length=None)
        
        # Recent messages (last 7 days)
        from datetime import datetime, timedelta
        seven_days_ago = datetime.utcnow() - timedelta(days=7)
        recent_messages = await db.contacts.count_documents({
            "created_at": {"$gte": seven_days_ago}
        })
        
        # New messages (status = "new")
        new_messages = await db.contacts.count_documents({"status": "new"})
        
        return {
            "total_messages": total_messages,
            "new_messages": new_messages,
            "recent_messages": recent_messages,
            "messages_by_status": {item["_id"]: item["count"] for item in messages_by_status}
        }
        
    except Exception as e:
        logger.error(f"Error fetching contact stats: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch contact statistics"
        )
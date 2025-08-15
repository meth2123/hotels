from fastapi import APIRouter, HTTPException, status, Depends
from ..auth.dependencies import get_admin_user
from ..database import db
from datetime import datetime, timedelta
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/admin", tags=["Admin"])

@router.get("/stats")
async def get_admin_stats(current_user = Depends(get_admin_user)):
    """Get general admin statistics"""
    try:
        # Projects stats
        total_projects = await db.projects.count_documents({})
        visible_projects = await db.projects.count_documents({"is_visible": True})
        
        # Testimonials stats
        total_testimonials = await db.testimonials.count_documents({})
        visible_testimonials = await db.testimonials.count_documents({"is_visible": True})
        
        # Services stats
        total_services = await db.services.count_documents({})
        active_services = await db.services.count_documents({"is_active": True})
        
        # Contact messages stats
        total_messages = await db.contacts.count_documents({})
        new_messages = await db.contacts.count_documents({"status": "new"})
        
        # Users stats
        total_users = await db.users.count_documents({})
        admin_users = await db.users.count_documents({"role": "admin"})
        
        # Recent activity (last 7 days)
        seven_days_ago = datetime.utcnow() - timedelta(days=7)
        
        recent_projects = await db.projects.count_documents({
            "created_at": {"$gte": seven_days_ago}
        })
        
        recent_messages = await db.contacts.count_documents({
            "created_at": {"$gte": seven_days_ago}
        })
        
        recent_testimonials = await db.testimonials.count_documents({
            "created_at": {"$gte": seven_days_ago}
        })
        
        return {
            "projects": {
                "total": total_projects,
                "visible": visible_projects,
                "hidden": total_projects - visible_projects,
                "recent": recent_projects
            },
            "testimonials": {
                "total": total_testimonials,
                "visible": visible_testimonials,
                "hidden": total_testimonials - visible_testimonials,
                "recent": recent_testimonials
            },
            "services": {
                "total": total_services,
                "active": active_services,
                "inactive": total_services - active_services
            },
            "messages": {
                "total": total_messages,
                "new": new_messages,
                "processed": total_messages - new_messages,
                "recent": recent_messages
            },
            "users": {
                "total": total_users,
                "admins": admin_users,
                "regular": total_users - admin_users
            }
        }
        
    except Exception as e:
        logger.error(f"Error fetching admin stats: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch admin statistics"
        )

@router.get("/recent-activity")
async def get_recent_activity(current_user = Depends(get_admin_user)):
    """Get recent activity for admin dashboard"""
    try:
        activities = []
        
        # Recent projects (last 10)
        recent_projects = await db.projects.find({}).sort("created_at", -1).limit(5).to_list(length=5)
        for project in recent_projects:
            activities.append({
                "type": "project",
                "action": "created",
                "title": f"Nouveau projet: {project['name']}",
                "description": f"Projet {project['type']} à {project['location']}",
                "date": project["created_at"],
                "id": project["id"]
            })
        
        # Recent messages (last 10)
        recent_messages = await db.contacts.find({}).sort("created_at", -1).limit(5).to_list(length=5)
        for message in recent_messages:
            activities.append({
                "type": "message",
                "action": "received",
                "title": f"Message de {message['name']}",
                "description": f"De {message['company'] or message['email']}",
                "date": message["created_at"],
                "id": message["id"]
            })
        
        # Recent testimonials (last 5)
        recent_testimonials = await db.testimonials.find({}).sort("created_at", -1).limit(3).to_list(length=3)
        for testimonial in recent_testimonials:
            activities.append({
                "type": "testimonial",
                "action": "added",
                "title": f"Témoignage de {testimonial['name']}",
                "description": f"{testimonial['position']} chez {testimonial['company']}",
                "date": testimonial["created_at"],
                "id": testimonial["id"]
            })
        
        # Sort all activities by date (most recent first)
        activities.sort(key=lambda x: x["date"], reverse=True)
        
        # Return top 15 activities
        return activities[:15]
        
    except Exception as e:
        logger.error(f"Error fetching recent activity: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch recent activity"
        )

@router.get("/dashboard-summary")
async def get_dashboard_summary(current_user = Depends(get_admin_user)):
    """Get dashboard summary with key metrics"""
    try:
        # Get current date ranges
        now = datetime.utcnow()
        today = now.replace(hour=0, minute=0, second=0, microsecond=0)
        week_ago = now - timedelta(days=7)
        month_ago = now - timedelta(days=30)
        
        # Key metrics
        summary = {
            "quick_stats": {
                "total_projects": await db.projects.count_documents({}),
                "pending_messages": await db.contacts.count_documents({"status": "new"}),
                "total_testimonials": await db.testimonials.count_documents({}),
                "active_services": await db.services.count_documents({"is_active": True})
            },
            "recent_activity": {
                "projects_this_week": await db.projects.count_documents({
                    "created_at": {"$gte": week_ago}
                }),
                "messages_this_week": await db.contacts.count_documents({
                    "created_at": {"$gte": week_ago}
                }),
                "testimonials_this_month": await db.testimonials.count_documents({
                    "created_at": {"$gte": month_ago}
                })
            },
            "urgent_tasks": [],
            "system_health": {
                "database_status": "healthy",
                "last_backup": "N/A",
                "uptime": "N/A"
            }
        }
        
        # Add urgent tasks based on data
        pending_count = summary["quick_stats"]["pending_messages"]
        if pending_count > 0:
            summary["urgent_tasks"].append({
                "type": "messages",
                "title": f"{pending_count} message(s) en attente",
                "priority": "high" if pending_count > 5 else "medium",
                "url": "/admin/contacts"
            })
        
        # Check for projects without testimonials
        projects_without_testimonials = await db.projects.count_documents({
            "status": "completed",
            "_id": {"$nin": await db.testimonials.distinct("project_id")}
        })
        
        if projects_without_testimonials > 0:
            summary["urgent_tasks"].append({
                "type": "testimonials",
                "title": f"{projects_without_testimonials} projet(s) sans témoignage",
                "priority": "low",
                "url": "/admin/testimonials"
            })
        
        return summary
        
    except Exception as e:
        logger.error(f"Error fetching dashboard summary: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch dashboard summary"
        )
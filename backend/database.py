from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging

logger = logging.getLogger(__name__)

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017/cmwebdesigner')
client = AsyncIOMotorClient(mongo_url)
db = client.cmwebdesigner

async def create_indexes():
    """Create database indexes for better performance"""
    try:
        # Users indexes
        await db.users.create_index("email", unique=True)
        await db.users.create_index("username")
        
        # Projects indexes
        await db.projects.create_index("type")
        await db.projects.create_index("location")
        await db.projects.create_index("year")
        await db.projects.create_index("is_visible")
        await db.projects.create_index("created_at")
        
        # Testimonials indexes
        await db.testimonials.create_index("project_id")
        await db.testimonials.create_index("is_visible")
        
        # Services indexes
        await db.services.create_index("is_active")
        await db.services.create_index("order")
        
        # Contacts indexes
        await db.contacts.create_index("status")
        await db.contacts.create_index("created_at")
        
        logger.info("Database indexes created successfully")
    except Exception as e:
        logger.error(f"Error creating indexes: {e}")

async def init_admin_user():
    """Create default admin user if not exists"""
    try:
        admin_exists = await db.users.find_one({"role": "admin"})
        if not admin_exists:
            from .auth.password import hash_password
            from .models.user import User
            
            admin_user = User(
                username="admin",
                email="admin@cmwebdesigner.sn",
                password=hash_password("admin123"),
                role="admin"
            )
            
            await db.users.insert_one(admin_user.dict())
            logger.info("Default admin user created: admin@cmwebdesigner.sn / admin123")
        else:
            logger.info("Admin user already exists")
    except Exception as e:
        logger.error(f"Error creating admin user: {e}")
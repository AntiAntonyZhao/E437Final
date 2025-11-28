# Database Directory

This directory contains the H2 file-based database for the Liquor Store Inventory System.

## Database Files

- **liquorstore.mv.db** - Main database file (contains all tables and data)
- **liquorstore.lock.db** - Lock file (created when database is in use)
- **liquorstore.trace.db** - Trace/log file (if debugging is enabled)

## Important Notes

### For Team Members (Git)
- Database files (*.mv.db, *.lock.db, *.trace.db) are **ignored by Git**
- Only the directory structure (.gitkeep) is tracked
- Each team member will have their own local database instance

### Database Persistence
✅ Data **persists** across server restarts
✅ Changes made via API are **permanently saved**
✅ Perfect for CRUD operations (Create, Read, Update, Delete)

### Accessing the Database

#### 1. Via Application API
```
GET http://localhost:8000/api/inventory
```

#### 2. Via H2 Console (Web UI)
When backend is running, access:
```
http://localhost:8000/h2-console
```

Connection Settings:
- **JDBC URL**: `jdbc:h2:file:./data/liquorstore`
- **User Name**: `sa`
- **Password**: (leave empty)

### Reset Database
To start fresh with initial sample data:
1. Stop the backend server
2. Delete all database files in this directory (keep .gitkeep)
3. Restart the backend - schema.sql will recreate tables and data

### Database Schema

```sql
CREATE TABLE liquor (
    id INTEGER AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    container_type VARCHAR(50) NOT NULL,
    abv DECIMAL(5,2) NOT NULL,
    quantity INTEGER NOT NULL
);
```

### Initial Data
22 products across 3 container types:
- **Bottles**: 5 products
- **Cans**: 10 products  
- **Packs**: 7 products

Brands: Heineken, Corona, Budweiser, Stella Artois, Bavaria Holland, Sapporo

## Configuration

Database configuration is in:
```
backend/src/main/resources/application.properties
```

Key setting:
```properties
spring.datasource.url=jdbc:h2:file:./data/liquorstore;AUTO_SERVER=TRUE
```

The `AUTO_SERVER=TRUE` flag allows multiple connections to the database simultaneously.

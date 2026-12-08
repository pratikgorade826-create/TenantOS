
# TenantOS Database Setup

## Database
- Database: tenantos_master
- Database type: MongoDB
- ODM: Mongoose

## Tenant Model
- tenantId
- companyName
- subdomain
- dbName
- status
- branding
- timestamps

## Sample Tenants

### Company A
- Tenant ID: T001
- Subdomain: company-a
- Database: tenant_a_db

### Company B
- Tenant ID: T002
- Subdomain: company-b
- Database: tenant_b_db

## Run Seed Script

```bash
node seed.js
```

This inserts or updates the two sample tenant records.

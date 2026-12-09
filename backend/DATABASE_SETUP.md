# TenantOS – Database Setup Guide

This guide explains how to install and start MongoDB on Windows, configure your backend environment variables, seed the sample tenant records, and verify the data in `tenantos_master`.

---

## 1. Install and Start MongoDB on Windows

### Installation
1. Download **MongoDB Community Server** for Windows from the official MongoDB Download Center (`.msi` installer).
2. Run the installer and choose **Complete** setup.
3. Keep **Install MongoD as a Service** checked (recommended) so MongoDB runs automatically in the background.
4. Optionally leave **Install MongoDB Compass** checked to get the desktop GUI, and install **MongoDB Shell (`mongosh`)** if it is not already included in your `PATH`.

### Starting MongoDB
If MongoDB is installed as a Windows service:

- **Using PowerShell (Administrator):**
  ```powershell
  net start MongoDB
  ```
  Or check its status:
  ```powershell
  Get-Service -Name MongoDB
  ```
- **Using Windows Services:**
  1. Press `Win + R`, type `services.msc`, and press Enter.
  2. Find **MongoDB Server (MongoDB)**.
  3. If the status is not **Running**, right-click it and choose **Start**.

> If you did not install MongoDB as a service, start `mongod` manually in a terminal and point `--dbpath` to your local data directory.

---

## 2. Backend Environment Variables (`.env`)

Create a `.env` file inside the `backend/` folder (you can copy `backend/.env.example`) with the following variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/tenantos_master
```

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `PORT` | Port number where the backend Express server listens | `5000` |
| `MONGO_URI` | MongoDB connection string for the master tenant registry database | `mongodb://127.0.0.1:27017/tenantos_master` |

> **Note:** In `backend/config/db.js`, if `MONGO_URI` is not set in `.env`, the connection helper falls back to `mongodb://127.0.0.1:27017/tenantos_master`. Do **not** commit `backend/.env` to Git (it is ignored by the root `.gitignore`).

---

## 3. The `tenantos_master` Database

`tenantos_master` is the central **master database** for TenantOS. In a multi-tenant B2B SaaS architecture, incoming requests first consult this master database to look up:
- Which tenant owns a given subdomain (for example, `company-a` or `company-b`).
- Whether that tenant is `active` or `suspended`.
- Branding settings (`primaryColor`, `logo`) for that tenant.
- Which tenant-specific database (`dbName`) holds that company's isolated application data.

---

## 4. The `tenants` Collection

Inside `tenantos_master`, Mongoose stores tenant registry records in the **`tenants`** collection (defined by the `Tenant` model in `backend/models/Tenant.js`).

Each document in `tenants` contains:

| Field | Type | Rules / Notes |
| :--- | :--- | :--- |
| `tenantId` | `String` | Required, unique (e.g., `"T001"`) |
| `companyName` | `String` | Required (e.g., `"ABC Ltd."`) |
| `subdomain` | `String` | Required, unique, trimmed, lowercase, matches `/^[a-z0-9-]+$/` |
| `dbName` | `String` | Required; name of the tenant's dedicated database |
| `status` | `String` | `"active"` or `"suspended"` (defaults to `"active"`) |
| `branding.primaryColor` | `String` | Hex color string (defaults to `"#2563eb"`) |
| `branding.logo` | `String` | Logo URL/path (defaults to `""`) |
| `createdAt` / `updatedAt` | `Date` | Automatically managed by Mongoose `timestamps: true` |

---

## 5. Run the Seed Script

Make sure MongoDB is running, then run the seed script from inside the `backend` directory:

```powershell
cd backend
node seed.js
```

Expected output:

```text
Master DB Connected: 127.0.0.1
Sample tenants inserted successfully
```

`backend/seed.js` uses `Tenant.updateOne(..., { upsert: true, runValidators: true })`, so running `node seed.js` multiple times updates `T001` and `T002` in place without creating duplicate records or deleting existing tenants.

---

## 6. Sample Tenants (`T001` and `T002`)

Running `node seed.js` seeds two sample tenant registry entries:

### `T001` — Company A
- **`tenantId`:** `T001`
- **`companyName`:** `ABC Ltd.`
- **`subdomain`:** `company-a`
- **`dbName`:** `tenant_a_db`
- **`status`:** `active`
- **`branding.primaryColor`:** `#2563eb`
- **`branding.logo`:** `""`

### `T002` — Company B
- **`tenantId`:** `T002`
- **`companyName`:** `XYZ Pvt. Ltd.`
- **`subdomain`:** `company-b`
- **`dbName`:** `tenant_b_db`
- **`status`:** `active`
- **`branding.primaryColor`:** `#16a34a`
- **`branding.logo`:** `""`

---

## 7. Important Note About `tenant_a_db` and `tenant_b_db`

`tenant_a_db` and `tenant_b_db` are **registry values** (stored in the `dbName` field of the `T001` and `T002` documents inside `tenantos_master.tenants`).

- The seed script **does not create** the `tenant_a_db` or `tenant_b_db` databases in MongoDB.
- Those values act as metadata telling TenantOS which database name to connect to once tenant-level data operations are performed for Company A or Company B.

---

## 8. Verify Records in MongoDB Compass

1. Open **MongoDB Compass**.
2. Create or select a connection to:
   ```text
   mongodb://127.0.0.1:27017
   ```
   and click **Connect**.
3. In the left sidebar, expand **`tenantos_master`**.
4. Click the **`tenants`** collection.
5. Confirm that **2 documents** are listed (`T001` for `ABC Ltd.` and `T002` for `XYZ Pvt. Ltd.`).

---

## 9. Verify Records Using `mongosh`

Open a terminal and launch the MongoDB shell:

```powershell
mongosh
```

Then run these commands inside `mongosh`:

```javascript
use tenantos_master
db.tenants.find().pretty()
db.tenants.countDocuments()
```

- `use tenantos_master` switches to the master registry database.
- `db.tenants.find().pretty()` displays the formatted `T001` and `T002` tenant documents.
- `db.tenants.countDocuments()` should return `2` (assuming only the two sample tenants have been seeded).

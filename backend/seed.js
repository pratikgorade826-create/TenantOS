require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Tenant = require("./models/Tenant");

const sampleTenants = [
    {
        tenantId: "T001",
        companyName: "ABC Ltd.",
        subdomain: "company-a",
        dbName: "tenant_a_db",
        status: "active",
        branding: {
            primaryColor: "#2563eb",
            logo: ""
        }
    },
    {
        tenantId: "T002",
        companyName: "XYZ Pvt. Ltd.",
        subdomain: "company-b",
        dbName: "tenant_b_db",
        status: "active",
        branding: {
            primaryColor: "#16a34a",
            logo: ""
        }
    }
];

const seedTenants = async () => {
    try {
        await connectDB();

        for (const tenant of sampleTenants) {
            await Tenant.updateOne(
                { tenantId: tenant.tenantId },
                { $set: tenant },
                {
                    upsert: true,
                    runValidators: true
                }
            );
        }

        console.log("Sample tenants inserted successfully");

    } catch (error) {
        console.error("Seeding failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedTenants();

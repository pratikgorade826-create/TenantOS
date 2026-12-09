const { describe, test } = require("node:test");
const assert = require("node:assert/strict");
const Tenant = require("../models/Tenant");

const buildValidTenantData = (overrides = {}) => ({
    tenantId: "T001",
    companyName: "ABC Ltd.",
    subdomain: "company-a",
    dbName: "tenant_a_db",
    ...overrides
});

describe("Tenant Model Validation", () => {
    describe("valid subdomains", () => {
        for (const subdomain of ["company-a", "company-b", "company123"]) {
            test(`accepts valid subdomain "${subdomain}"`, async () => {
                const tenant = new Tenant(buildValidTenantData({ subdomain }));
                await assert.doesNotReject(() => tenant.validate());
                assert.equal(tenant.subdomain, subdomain);
            });
        }
    });

    describe("invalid subdomains", () => {
        for (const subdomain of ["company a", "company@a"]) {
            test(`rejects invalid subdomain "${subdomain}"`, async () => {
                const tenant = new Tenant(buildValidTenantData({ subdomain }));
                await assert.rejects(
                    () => tenant.validate(),
                    (err) => {
                        assert.equal(err.name, "ValidationError");
                        assert.ok(err.errors.subdomain, "Expected subdomain validation error");
                        return true;
                    }
                );
            });
        }

        test('rejects "Company-A" against the schema match regex (while schema lowercase: true normalizes it before validate)', async () => {
            const matchRegex = Tenant.schema.path("subdomain").options.match;
            assert.equal(matchRegex.test("Company-A"), false);

            // Because Tenant.js defines lowercase: true on subdomain, Mongoose lowercases
            // "Company-A" to "company-a" before running the match validator.
            const tenant = new Tenant(buildValidTenantData({ subdomain: "Company-A" }));
            assert.equal(tenant.subdomain, "company-a");
            await assert.doesNotReject(() => tenant.validate());
        });
    });

    describe("required fields", () => {
        for (const field of ["tenantId", "companyName", "subdomain", "dbName"]) {
            test(`requires "${field}"`, async () => {
                const data = buildValidTenantData();
                delete data[field];

                const tenant = new Tenant(data);
                await assert.rejects(
                    () => tenant.validate(),
                    (err) => {
                        assert.equal(err.name, "ValidationError");
                        assert.equal(err.errors[field]?.kind, "required");
                        return true;
                    }
                );
            });
        }
    });

    describe("status enum validation", () => {
        test('defaults status to "active"', async () => {
            const tenant = new Tenant(buildValidTenantData());
            await assert.doesNotReject(() => tenant.validate());
            assert.equal(tenant.status, "active");
        });

        for (const status of ["active", "suspended"]) {
            test(`accepts valid status "${status}"`, async () => {
                const tenant = new Tenant(buildValidTenantData({ status }));
                await assert.doesNotReject(() => tenant.validate());
                assert.equal(tenant.status, status);
            });
        }

        test('rejects invalid status "inactive"', async () => {
            const tenant = new Tenant(buildValidTenantData({ status: "inactive" }));
            await assert.rejects(
                () => tenant.validate(),
                (err) => {
                    assert.equal(err.name, "ValidationError");
                    assert.equal(err.errors.status?.kind, "enum");
                    return true;
                }
            );
        });
    });
});

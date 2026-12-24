# Prowider — User Guide

- **Live Demo**: https://prowider.netlify.app/

This guide walks you through running, using, and testing all features of the **Prowider Lead Generation & Automatic Distribution System**.

---

## 1. Starting the Application

Make sure **MongoDB** is running locally (`mongodb://127.0.0.1:27017`), then start both services:

1. **Start the Express Backend** (Port `5000`):
   ```bash
   cd backend
   npm install
   npm start
   ```
   On startup, the backend automatically seeds **3 services** (`Service 1`, `Service 2`, `Service 3`) and **8 providers** (`Provider 1`–`Provider 8`), each with a monthly quota of **10**.

2. **Start the Next.js Frontend** (Port `3000`):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Open **http://localhost:3000** in your browser.

---

## 2. Submitting Customer Enquiries (`/request-service`)

1. Navigate to **Request Service** (`/request-service`).
2. Fill in:
   - **Customer Name**
   - **Mobile Number** (10 digits)
   - **City**
   - **Service Type** (`Service 1`, `Service 2`, or `Service 3`)
   - **Description of Requirement**
3. Click **Submit Service Enquiry**.
   - The system validates your input, saves the lead to MongoDB, and distributes it to **3 eligible providers**.
   - **Duplicate Rule**: Submitting the same mobile number for the **same service** is blocked (`409 Conflict`). Submitting the same mobile number for a **different service** is allowed.

---

## 3. Viewing the Live Provider Dashboard (`/dashboard`)

1. Navigate to **Provider Dashboard** (`/dashboard`).
2. Each of the 8 provider cards displays:
   - Provider name, offered services, and Active/Inactive status
   - **Monthly Quota**, **Received** count, and **Remaining** quota
   - List of received leads (Customer Name, Mobile, City, Service Type, Role, Description, Date Received)
3. **Real-Time Updates**:
   - Open `/dashboard` in one browser tab and `/request-service` in another.
   - Submit an enquiry — the receiving provider cards update **automatically** via Server-Sent Events (SSE) without refreshing.
4. **Search, Filter & Pagination**:
   - Use the search bar to filter leads by customer name, mobile, city, or description.
   - Use the service dropdown to filter by `Service 1`, `Service 2`, or `Service 3`.
   - Use **Prev / Next** buttons on provider cards when a provider has more than 5 leads.

---

## 4. Testing & Recovery Panel (`/test-tools`)

1. Navigate to **Test Tools** (`/test-tools`).
2. **Unlock the Panel**:
   - Enter the admin key (default: `prowider-admin-2026` from `backend/.env`) and click **Unlock**.
   - Without unlocking, protected test actions remain disabled.
3. **Lead & Concurrency Testing**:
   - Select a service and click **Generate 1 Lead**, **Generate 10 Simultaneous**, or **Generate 20 Simultaneous**.
   - Check the **Operation Results Log** and `/dashboard` to verify quotas never exceed 10 and unallocated leads move to **Pending Lead Allocations** with a recorded reason.
4. **Subscription & Payment Webhook Simulation**:
   - Select a provider (e.g., `Provider 1`) and click **1. Request Subscription** to create a `pending` payment (notice the quota does **not** reset yet).
   - Click **Simulate Success** to send an HMAC-SHA256 signed webhook — the provider becomes active and their monthly quota resets (`0/10 used`).
   - Click **Trigger Duplicate** to verify repeated webhook events are ignored and do **not** reset the quota again.
   - Click **Simulate Failed** to test failed payment handling, or **Invalid Signature** to verify `401 Unauthorized` rejection.
5. **Provider Status & Retries**:
   - Toggle any mandatory provider **Inactive** in **Provider Quotas & Status**, submit a lead for their service, and observe it appear under **Pending Lead Allocations**. Re-activate the provider and click **Retry** to complete allocation.
   - Check **Simulate email failure** when generating a lead, then click **Retry Email** under **Failed Notifications** to resend without creating duplicate assignments.

---

## 5. Allocation Rules Quick Reference

| Service | Mandatory Providers | Rotating Pool (Remaining Slots) | Total Assigned |
| :--- | :--- | :--- | :--- |
| **Service 1** | Provider 1 | 2 from Providers 2, 3, 4 | 3 |
| **Service 2** | Provider 5 | 2 from Providers 6, 7, 8 | 3 |
| **Service 3** | Providers 1, 4 | 1 from Providers 2, 3, 5, 6, 7, 8 | 3 |

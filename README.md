# Prowider — Lead Generation & Automatic Distribution System

A full-stack lead generation and automated distribution platform built with **Next.js (React + Tailwind CSS)**, **Express.js**, and **MongoDB (Mongoose)**.

- **Live Demo**: https://prowider.netlify.app/
- **GitHub Repository**: https://github.com/deshmukhsuyash98-collab/Prowider

---

## 1. Architecture & Project Structure

```text
├── backend/                  # Express + Mongoose + SSE backend
│   ├── src/
│   │   ├── config/db.js      # MongoDB connection & transaction capability check
│   │   ├── models/           # Mongoose schemas & compound unique indexes
│   │   ├── seed/             # Idempotent initial seeding (3 services, 8 providers)
│   │   ├── services/         # Allocation engine, webhook security, SSE, notifications
│   │   ├── middleware/       # Admin test-panel key verification
│   │   └── routes/           # REST API & SSE endpoints
│   └── tests/verifyAll.js    # End-to-end integration & concurrency test suite
└── frontend/                 # Next.js App Router + Tailwind CSS frontend
    └── src/
        ├── app/              # /request-service, /dashboard, /test-tools
        ├── components/       # Modular UI components (all <= 60 lines)
        ├── hooks/            # SSE realtime & dashboard/test-tool hooks
        └── lib/              # Typed API client & interfaces
```

---

## 2. Local Setup & Installation

### Prerequisites
- Node.js 20+
- MongoDB Server running locally on `mongodb://127.0.0.1:27017` (or a MongoDB Atlas URI)

### 1. Backend Setup
```bash
cd backend
cp .env.example .env
npm install
npm start
```
The backend starts on `http://localhost:5000` and automatically seeds the 3 services, 8 providers (each with `monthlyQuota: 10`), and persistent rotation cursors if they do not already exist.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The frontend starts on `http://localhost:3000` and proxies `/api/*` requests (including SSE `/api/events`) to `BACKEND_URL` (`http://127.0.0.1:5000` by default).

### 3. Run Integration & Concurrency Tests
With the backend running:
```bash
cd backend
node tests/verifyAll.js
```

---

## 3. Database Design (MongoDB + Mongoose)

- **`Service`**: `code` (unique), `name`, `description`.
- **`Provider`**: `code` (unique), `name`, `email`, `servicesOffered[]`, `monthlyQuota` (10), `leadsUsed` (0), `isActive`, `subscriptionStatus`.
- **`Lead`**: `customerName`, `mobileNumber`, `city`, `serviceCode`, `serviceName`, `description`, `allocationStatus` (`allocated` | `pending_allocation`), `pendingReason`.
  - **Unique Compound Index**: `{ mobileNumber: 1, serviceCode: 1 }` — prevents duplicate enquiries for the same mobile number + service at the database level, while allowing the same mobile number for different services.
- **`LeadAssignment`**: `leadId`, `providerId`, `providerCode`, `serviceCode`, `role` (`mandatory` | `rotating`).
  - **Unique Compound Index**: `{ leadId: 1, providerId: 1 }` — guarantees no provider receives the same lead twice.
- **`AllocationCursor`**: `serviceCode` (unique), `nextIndex` — persists round-robin rotation pointers across server restarts.
- **`AllocationRule`**: `serviceCode` (unique), `mandatory[]`, `pool[]`, `rotatingNeeded` — persists service allocation rules in MongoDB across server restarts.
- **`Payment`**: `providerId`, `providerCode`, `amount`, `status` (`pending` | `succeeded` | `failed`), `gatewayOrderId` (unique).
- **`WebhookEvent`**: `eventId` (unique), `eventType`, `paymentId`, `gatewayOrderId`, `status`, `payload` — maintains full webhook audit history and blocks duplicate processing.
- **`NotificationLog`**: `leadId`, `providerId`, `status` (`sent` | `failed`), `attempts`, `errorMessage` — tracks email delivery and enables safe retries without duplicating lead assignments.

---

## 4. Lead Distribution & Concurrency Handling

- **Allocation Rules**:
  - **Service 1**: Mandatory `Provider 1` + 2 rotating from `[Provider 2, 3, 4]`.
  - **Service 2**: Mandatory `Provider 5` + 2 rotating from `[Provider 6, 7, 8]`.
  - **Service 3**: Mandatory `Provider 1, 4` + 1 rotating from `[Provider 2, 3, 5, 6, 7, 8]`.
- **Atomic Quota & Concurrency**:
  - When running on a MongoDB replica set / Atlas, allocations execute inside `session.withTransaction()`.
  - On standalone MongoDB, allocations are serialized via an in-process lock and atomic `Provider.findOneAndUpdate({ code, isActive: true, $expr: { $lt: ['$leadsUsed', '$monthlyQuota'] } }, { $inc: { leadsUsed: 1 } })`.
  - If any mandatory provider is inactive or out of quota, or fewer than 3 eligible providers exist, all reservations from that attempt are rolled back and the lead is saved as `pending_allocation` with `pendingReason` recorded—never partially allocated.

---

## 5. Webhook Security & Duplicate Prevention

- **HMAC-SHA256 Signature Verification**: `POST /api/webhook/payment-success` verifies the `x-webhook-signature` header against the raw request body using `crypto.timingSafeEqual` and `WEBHOOK_SECRET`. Invalid/missing signatures return `401 Unauthorized`.
- **Idempotency / Duplicate Rejection**: `WebhookEvent` enforces a unique index on `eventId`, and `Payment.status === 'succeeded'` short-circuits repeat callbacks so a provider's monthly quota is never reset multiple times for the same payment event.
- **Protected Test Panel (`/test-tools`)**: Admin actions require a valid `x-test-admin-key` header (`ADMIN_TEST_KEY`, default `prowider-admin-2026` in local `.env`).

---

## 6. API Documentation

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Server, DB, and SSE client status |
| `GET` | `/api/services` | List available services |
| `POST` | `/api/leads` | Submit enquiry & trigger 3-provider allocation |
| `GET` | `/api/leads?status=` | List leads (e.g. `pending_allocation`) |
| `GET` | `/api/providers?search=&service=&page=&limit=` | List all 8 providers with stats & paginated leads |
| `POST` | `/api/subscribe` | Create a pending subscription payment |
| `POST` | `/api/webhook/payment-success` | HMAC-signed payment gateway webhook callback |
| `GET` | `/api/payments` | View payment and webhook event history |
| `GET` | `/api/notifications?status=` | View notification logs |
| `POST` | `/api/notifications/:id/retry` | Retry a failed notification |
| `GET` | `/api/events` | Server-Sent Events (SSE) stream for live dashboard updates |
| `POST` | `/api/test-tools/*` | Protected test endpoints (`x-test-admin-key` required) |

---

## 7. Deployment Guide (Live Demo)

1. **Database**: Create a free M0 cluster on **MongoDB Atlas**, allow `0.0.0.0/0` under Network Access, and copy the `mongodb+srv://...` connection string (`MONGODB_URI`).
2. **Backend (`backend/`)**: Deploy on **Render** (Free Web Service) with Root Directory `backend`, Build Command `npm install`, Start Command `npm start`, and environment variables `MONGODB_URI`, `WEBHOOK_SECRET`, `ADMIN_TEST_KEY`, and `FRONTEND_ORIGIN` (your Netlify URL).
3. **Frontend (`frontend/`)**: Deploy on **Netlify** (configured via `frontend/netlify.toml` with `@netlify/plugin-nextjs`) with Base Directory `frontend`, Build Command `npm run build`, Publish Directory `.next`, and both `BACKEND_URL` and `NEXT_PUBLIC_API_URL` set to your Render backend URL.

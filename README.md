# WedPlan — Wedding Planning Platform (Client)

**WedPlan** is a role-based wedding planning platform where customers can discover wedding services and submit booking requests, vendors can publish services and upgrade to a Premium subscription via Stripe, and admins can manage users, services, and platform transactions.

## Live & Repository Links

- **Live Website:** `<YOUR_LIVE_SITE_URL>`
- **Client Repository:** `<YOUR_CLIENT_REPO_URL>`
- **Server Repository:** `<YOUR_SERVER_REPO_URL>`

## Important Features

### Public & Discovery
- **Home Page:** Wedding-themed hero banner with CTA, featured approved services, category explorer, *Why Choose WedPlan?*, *How WedPlan Works*, and smooth Framer Motion animations.
- **Browse Services:** Public listing of approved and active services with search by name, category & location filtering, and price sorting (ascending & descending).
- **Protected Service Details:** Full service details and booking request form (unauthenticated users are redirected to Sign In).

### Authentication & Authorization
- **Better Auth Integration:** Email/Password registration & login with validation rules, plus Google OAuth authentication.
- **ImgBB Upload:** File upload support for profile avatars and wedding service images.
- **Role-Based Route Protection:** Dedicated dashboards and strict role checks for **Customer**, **Vendor**, and **Admin**.

### Role-Based Dashboards
- **Customer Dashboard:** Booking statistics overview, booking history with live status tracking, pending booking cancellation, and profile settings.
- **Vendor Dashboard:** Overview metrics, Add/Update/Delete services (Free plan limit: up to 3 active services), accept/reject booking requests, Stripe Checkout upgrade to **Premium** (unlimited services + Premium Vendor badge), and profile settings.
- **Admin Dashboard:** Platform overview stats, user management (search, role filter, block/unblock), service review (approve/reject/status update/delete), and transaction monitoring.

## Technology Stack

- **Frontend:** Next.js, TypeScript, Tailwind CSS, ShadCN UI
- **Animations:** Framer Motion
- **Authentication:** Better Auth (Credentials + Google OAuth + JWT)
- **Image Hosting:** ImgBB
- **Payments:** Stripe Checkout (Test Mode)
- **Backend API:** Express.js & MongoDB

## Environment Variables

Create a `.env.local` file in the root directory of `wedplan-client` (do not commit `.env.local` to GitHub):

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

## Installation Instructions

1. Clone the repository:
   ```bash
   git clone <YOUR_CLIENT_REPO_URL>
   cd wedplan-client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Add your `.env.local` file using the environment variables above.

## How to Run the Project Locally

1. Make sure the backend server (`wedplan-server`) is running on `http://localhost:5000`.
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.
4. To test a production build locally:
   ```bash
   npm run build
   npm start
   ```
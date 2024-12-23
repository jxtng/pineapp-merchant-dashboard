# PineApp Sales Tax Dashboard

A comprehensive sales tax management dashboard built for merchants, admins, and super admins to handle tax-related operations and business management.

## Overview

### Technologies Used

- **Framework & Language**:
  - Next.js 14
  - TypeScript

- **Frontend Stack**:
  - Tailwind CSS
  - Material UI
  - Headless UI
  - React Icons

- **State & Data Management**:
  - Jotai
  - React Query
  - Axios

- **Form Management**:
  - Formik
  - Yup

- **Utilities**:
  - Date-fns & Dayjs
  - React Hot Toast
  - React Datepicker
  - JWT Decode

### Folder Structure

  ```plaintext
  src/
  ├── pos/                        # POS routes
  │   ├── admin/                  # Admin dashboard routes
  │   ├── merchant/               # Merchant dashboard routes
  ├── super/                      # Super admin routes and dashboard items
  ├── merchant/                   # Merchant dashboard routes
  ├── forgot-password/            # Forgot password routes
  │   ├── verify-otp/             # Verify OTP routes for merchants
  │   ├── reset/                  # Merchant enter new password routes
  │   ├── admin/                  # Admin forgot password routes
  │   │   ├── verify-otp/         # Admin verify OTP routes
  │   │   ├── reset/              # Admin enter new password routes
  ├── sign-in/                    # Authentication routes
  ├── layout.tsx                  # Root layout
  └── page.tsx                    # Home page

  components/                     # Reusable UI components

  public/                         # Static assets and images
  ```

## Getting Started

### Available Routes

#### Authentication

- `/register`: User registration
- `/sign-in`: Default merchant sign-in
- `/sign-in/merchant`: Merchant sign-in
- `/sign-in/admin`: Admin sign-in
- `/sign-in/super-admin`: Super Admin sign-in

#### Dashboards

- `/home`: Super Admin Dashboard
- `/admin`: Admin Dashboard
- `/merchant`: Merchant Dashboard

### Local Setup

#### Prerequisites

- Node.js (v18 or later)
- npm (v9 or later)

#### Installation Steps

1. Clone the repository

   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Configure environment
   - Copy `.env.example` to `.env`
   - Fill in required configuration values

#### Running the Application

##### Development Mode

```bash
npm run dev
```

- Runs at `http://localhost:3000`

##### Production Mode

```bash
npm run build
npm run start
```

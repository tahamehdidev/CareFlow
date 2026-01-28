# 🏥 Careflow — Healthcare Management System

---

## 📋 Table of Contents

1. 🤖 [Introduction](#introduction)
2. ⚙️ [Tech Stack](#tech-stack)
3. 🔋 [Features](#features)
4. 🤸 [Getting Started](#getting-started)
5. 🕸️ [Project Structure](#project-structure)
6. 🔐 [Environment Variables](#environment-variables)
7. 🚀 [Deployment](#deployment)
8. 🔗 [Assets](#assets)
9. 📚 [Credits](#credits)

---

## 🤖 Introduction

**Careflow** is a full-stack healthcare management system designed to streamline patient registration, appointment scheduling, and administrative workflows.

Patients can easily register, upload documents, and book appointments with doctors, while administrators can manage schedules, confirm or cancel appointments, and send real-time SMS notifications — all from a clean, responsive dashboard.

This project focuses on **scalable architecture**, **real-world patterns**, and **production-ready tooling**.

---

## ⚙️ Tech Stack

* **Frontend**

  * Next.js (App Router)
  * TypeScript
  * Tailwind CSS
  * shadcn/ui

* **Backend & Services**

  * Appwrite (Auth, Database, Storage)
  * Twilio (SMS notifications)
  * Sentry (Error & performance monitoring)

---

## 🔋 Features

### 🧑‍⚕️ Patient Features

* Secure patient registration & profile management
* Book multiple appointments with doctors
* Upload identification & medical documents
* Receive SMS notifications for appointment updates
* Fully responsive experience across all devices

### 🛠️ Admin Features

* View and manage all patient appointments
* Schedule & confirm appointments
* Cancel appointments with reasons
* Monitor system performance using Sentry

### 🧩 System Features

* Role-based workflows
* Strong form validation with Zod
* Scalable folder & code architecture
* Reusable UI components
* Secure file uploads via Appwrite Storage

---

## 🤸 Getting Started

Follow these steps to run **Careflow** locally.

### Prerequisites

Ensure you have the following installed:

* Git
* Node.js (v18+ recommended)
* npm

---

### Clone the Repository

```bash
git clone https://github.com/your-username/careflow.git
cd careflow
```

---

### Install Dependencies

```bash
npm install
```

---

## 🔐 Environment Variables

Create a `.env.local` file in the root directory and add the following:

```env
# Appwrite
NEXT_PUBLIC_ENDPOINT=https://cloud.appwrite.io/v1
PROJECT_ID=
API_KEY=
DATABASE_ID=
PATIENT_COLLECTION_ID=
APPOINTMENT_COLLECTION_ID=
NEXT_PUBLIC_BUCKET_ID=

# Admin Access
NEXT_PUBLIC_ADMIN_PASSKEY=111111
```

> Replace all placeholder values with your actual Appwrite credentials.

---

### Run the Development Server

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser to view the app.

---

## 🕸️ Project Structure

```
careflow/
├── app/                # Next.js App Router
├── components/         # Reusable UI components
├── constants/          # App-wide constants
├── lib/                # Utilities & helpers
├── types/              # TypeScript types
├── public/             # Static assets
├── styles/             # Global styles
└── README.md
```

---

## 🚀 Deployment

Careflow can be deployed seamlessly on:

* **Vercel** (recommended)
* Netlify
* Any Node.js-compatible hosting platform

Make sure to configure your environment variables in the deployment dashboard.

---

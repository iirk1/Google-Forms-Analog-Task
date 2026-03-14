# **Dynamic Form Builder & Response Manager**

A powerful **Dynamic Form Builder** built with **React, TypeScript, and GraphQL**.
The application allows users to create custom forms, participate in surveys, and provides creators with a dedicated dashboard to analyze collected responses.

The project demonstrates **advanced state management with RTK Query, full-stack integration with Apollo Server, and dynamic UI rendering** based on complex data structures.

---

## **Technologies**

- **React** — building a dynamic component-based user interface
- **TypeScript** — ensuring data integrity across the full stack (Forms, Questions, and Answers)
- **Redux Toolkit & RTK Query** — managing global state and automatic cache synchronization using Tags
- **GraphQL & Apollo Server** — efficient data fetching and schema-first API design
- **React Router** — client-side navigation between creator and participant views
- **SCSS Modules** — modular and maintainable styling for a clean UI
- **Vite** — high-performance development and build environment

---

## **Features**

- **Dynamic Form Creation** — Build forms with custom titles, descriptions, and unlimited questions.
- **Multiple Question Types** — Support for `TEXT`, `MULTIPLE CHOICE` (Radio), `CHECKBOX` (Multi-select), and `DATE` inputs.
- **Smart Validation** — Real-time validation to ensure all required questions are answered before submission.
- **Creator Dashboard** — View and analyze form responses with automatic mapping of answers to their respective questions.
- **Auto-Sync Updates** — Using RTK Query tags (`providesTags`/`invalidatesTags`), the response list updates automatically when a new entry is submitted.
- **Fully Responsive** — Seamless experience across mobile, tablet, and desktop devices.
- **Data Transformation** — Advanced frontend logic to merge form structures with raw response data for a user-friendly display.

---

## **Installation**

### **1. Clone the repository**

```bash
git clone [https://github.com/iirk1/Google-Forms-Analog-Task.git]
cd dynamic-form-builder
```

### **2.Setup and Run the Server (Backend)**

```bash
cd server
npm install
npm start
# Server runs on http://localhost:4000
```

### **3. Setup and Run the Client (Frontend)**

```bash
cd client
npm install
npm run dev
```

## **Architecture Overview**

- **BFF (Backend for Frontend)**: Apollo Server acts as a gateway, allowing the frontend to request specific fields, reducing payload size.
- **Component Reusability**: Dynamic rendering of form fields based on the question type (e.g., `type === 'CHECKBOX'`), making the app easily extensible for new input types.
- **State Normalization**: Efficiently handling nested GraphQL objects to manage complex form states and responses in React.

---

**Developer:** Iryna Kohut
**Year:** 2026

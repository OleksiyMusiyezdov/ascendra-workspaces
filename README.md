# Ascendra Workspaces

Frontend dashboard for managing developer virtual machines and infrastructure monitoring.

The project was implemented as a take-home assignment for a Product Design Engineer role.

---

## Tech Stack

* React 19
* TypeScript
* Vite
* React Router
* Tailwind CSS v4
* TanStack Query
* MSW (Mock Service Worker)
* Recharts

---

## How to run

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

The application runs at:

```text
http://localhost:5173
```

Build for production:

```bash
npm run build
```

---

# Part A – Product & UX Thinking

## How I interpreted the brief

I interpreted the application as two separate products sharing the same domain:

* Developer Dashboard
* Admin Dashboard

The main distinction is responsibility.

Developers care only about their own machines and daily workflows:

* viewing their VMs;
* checking resource usage;
* starting and stopping machines;
* opening their development environment.

Admins care about infrastructure efficiency:

* overall fleet health;
* utilization trends;
* VM inventory;
* templates and capacity planning.

Because of these different goals, I intentionally created two different layouts and navigation structures.

---

## Information Architecture

### Developer Area

* My Machines
* Machine Details

### Admin Area

* Overview
* Inventory
* Utilization
* Templates

Navigation is intentionally shallow so the most important information is reachable in one click.

---

## Key decisions

### Custom UI Kit

I intentionally did not use shadcn/ui.

Instead, I built a small custom UI kit:

* Button
* Card
* Badge
* LoadingState
* EmptyState
* ErrorState

This keeps the project lightweight and demonstrates component design skills.

---

### Mock backend

I used:

* MSW
* Typed API client
* TanStack Query

This allows the UI to behave as if it talks to a real backend:

* loading states;
* error states;
* empty states;
* asynchronous requests.

---

### Data visualization

I used Recharts for:

* CPU utilization;
* Memory utilization;
* VM status distribution.

I prioritized readability over highly customized charts.

---

## Trade-offs

Because of the time constraint, I intentionally simplified several areas:

* VM actions are UI-only stubs;
* Open IDE is not functional;
* Template editing is a placeholder;
* Inventory table is not searchable or filterable;
* Cost metrics are not implemented;
* Policies and quotas are not implemented.

I preferred delivering a complete and consistent experience for both personas instead of partially implementing every
requirement.

---

## What I would do with more time

If I had more time I would implement:

* Search and filters for Inventory;
* Policies and quotas;
* Users & Teams management;
* Infrastructure cost dashboard;
* Real-time updates with polling or WebSockets;
* Activity logs for VMs;
* Dark mode;
* Unit and integration tests;
* Accessibility improvements and keyboard navigation.

---

## Features

### Developer

* My Machines
* Machine Details
* VM lifecycle actions
* Resource usage
* Open IDE action

### Admin

* Fleet Overview
* VM Inventory
* Fleet Utilization
* VM Templates
* Create/Edit Template

---

## Mock API

Implemented using MSW.

Endpoints:

```text
GET /api/my-vms
```

Mock data:

```text
src/mocks/data
```

---

## Project Structure

```text
src

api/
components/
features/
layouts/
mocks/
pages/
routes/
types/

App.tsx
main.tsx
index.css
```

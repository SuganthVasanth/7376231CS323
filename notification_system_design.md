# Notification System Design

## Overview

This project is a notification management system developed using React for the frontend and Node.js + Express for the backend. The application allows users to create, view, filter, and manage notifications.

A reusable logging middleware has been implemented to track application events, API calls, warnings, errors, and important lifecycle activities.

---

# System Architecture

## Frontend
- React + Vite
- Material UI
- Responsive design for desktop and mobile devices

## Backend
- Node.js
- Express.js
- REST API architecture

## Logging Middleware
- Shared reusable logging utility
- Sends logs to the external logging server
- Used across frontend and backend

---

# High Level Flow

User → Frontend UI → Backend API → Notification Data

Simultaneously:

Frontend/Backend → Logging Middleware → External Logging API

---

# Frontend Design

## Components

### NotificationCard
Displays individual notification details.

### NotificationForm
Used to create new notifications.

### Navbar
Provides navigation and filtering options.

### Dashboard Page
Displays all notifications.

---

# Backend Design

## API Endpoints

### GET /notifications
Fetch all notifications.

### POST /notifications
Create a new notification.

### PATCH /notifications/:id/read
Mark notification as read.

### DELETE /notifications/:id
Delete a notification.

---

# Logging Middleware Design

## Purpose

The logging middleware captures:
- informational events
- warnings
- errors
- debugging details
- API lifecycle activities

## Reusable Function

```js
Log(stack, level, package, message)
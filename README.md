# 🚗 Smart Parking Management System

This is a full-stack web application designed to manage and automate parking operations in malls or other commercial spaces. It allows for easy vehicle slot assignment, real-time tracking of parking sessions, billing computation, and revenue analytics — all from a responsive and modern interface.

---

## 📌 Table of Contents

- [Features](#features)
- [How to Use the Website](#how-to-use-the-website)
- [Tech Stack](#tech-stack)
- [Getting Started Locally](#getting-started-locally)
- [Project Structure](#project-structure)
- [Future Enhancements](#future-enhancements)
- [Author](#author)

---

## ✅ Features

The system is built progressively in levels to showcase modular improvements. Here’s a breakdown of what's available:

### 🔹 Level 0 – Core Parking System
- **Add Slots**: Operators can add parking slots of various types — Car, Bike, EV, Handicap.
- **Auto Slot Allocation**: The system automatically finds a free slot for the vehicle based on type.
- **Manual Slot Selection**: Users can also manually choose a slot if preferred.
- **Slot Status Management**: Slots can be marked as Available, Occupied, or Maintenance.

### 🔹 Level 1 – Parking Session Management
- **Session Start**: When a vehicle enters, a new session is created with its entry time.
- **Session End**: Upon exit, the session is marked completed with the exact exit timestamp.
- **Vehicle Type Mapping**: Each vehicle type is mapped to eligible slot types dynamically.

### 🔹 Level 2 – Billing System
- **Hourly Billing**: The billing amount is calculated based on the duration of the parking session.
- **Session Cost Display**: Billing details are shown after session completion.

### 🎁 Bonus – Analytics Dashboard
- **Total Revenue**: Displays total revenue collected from completed sessions.
- **Active vs Completed Sessions**: A quick glance at ongoing vs completed vehicle sessions.
- **Real-time Data Updates**: Dashboards reflect the latest data as actions occur.



## 🔧 How to Use the Website

1. **Add Parking Slots**
   - Navigate to the **Slots** section.
   - Add available slots, specifying the type (Car, Bike, etc.).
   - Set the initial status (default is Available).

2. **Start a Session**
   - Go to the **Sessions** section.
   - Enter vehicle details like number and type.
   - The system auto-assigns a suitable available slot.
   - You may override and select a different slot manually.

3. **End a Session**
   - Find the ongoing session in the session list.
   - Click on **Check Out** to record exit time and compute billing.

4. **View Analytics**
   - Switch to the **Reports** tab.
   - Monitor total revenue, current activity, and session stats.

5. **Maintenance Mode**
   - In the **Slots** view, toggle a slot’s status to `maintenance` when needed.
   - Such slots won’t be assigned to any incoming vehicle.

---

## 🧱 Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| Frontend     | React, TypeScript, Tailwind CSS     |
| Backend      | Node.js, Express                    |
| Database     | MongoDB with Mongoose               |
| State Mgmt   | React Context API                   |
| UI Libraries | Lucide Icons, ShadCN                |

---

## 🚀 Getting Started Locally

### 1. npm install
### 2. npm run dev
### 3. once run the playground.js file so that the generated data of slots can be stored in your local mongodb
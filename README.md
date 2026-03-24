# 📘 Smart Leave Management System

## 📌 Project Overview

The **Smart Leave Management System** is a web application built using **React.js, Redux, Redux Toolkit, and Redux Thunk**.
It allows users to apply for leave, manage leave records, approve or reject requests, and track leave status efficiently.

The project uses **JSON Server** as a mock backend to store and manage leave data. Redux Toolkit manages the global state and handles asynchronous API operations using **Redux Thunk**.

---

# 🚀 Features

### Apply Leave

Employees can submit leave requests by entering:

* Employee Name
* Leave Type
* Start Date
* End Date
* Reason

Each request is stored with a default **Pending** status.

---

### View Leave Records

All leave requests are displayed in a **card layout** showing:

* Employee Name
* Leave Type
* Leave Duration
* Reason
* Status

---
screen shot

<img width="1439" height="903" alt="Screenshot 2026-03-24 214244" src="https://github.com/user-attachments/assets/08c2fb8e-6394-4cd9-b399-53471d9bb13d" />
approve :- <img width="1225" height="861" alt="Screenshot 2026-03-24 214447" src="https://github.com/user-attachments/assets/8ed9559f-d3c4-4416-a624-dd5969490513" />
reject:- <img width="1181" height="898" alt="Screenshot 2026-03-24 214945" src="https://github.com/user-attachments/assets/ccb88abb-7c3f-4861-847b-0f32d4e00872" />
jsonserver:- <img width="1881" height="887" alt="Screenshot 2026-03-24 214348" src="https://github.com/user-attachments/assets/6df1f809-ed05-4bba-ac32-294e9f5f3a1f" />

----

### Approve / Reject Leave

Managers can manage leave requests using:

* **Approve Button** → Changes status to Approved
* **Reject Button** → Changes status to Rejected

The UI updates instantly using Redux state.

---

### Delete Leave

Users can remove leave requests if needed.
The record is deleted from both **Redux state and JSON Server database**.

---

### Search Filter

A search bar allows users to **filter leave records by employee name** in real time.

---

# 🛠 Tech Stack

**Frontend**

* React.js

**State Management**

* Redux
* Redux Toolkit

**Middleware**

* Redux Thunk

**Backend (Mock API)**

* JSON Server

**Styling**

* Custom CSS

---

# 📂 Project Structure

```
src/
│
├── app/
│   └── store.js
│
├── features/
│   └── leaveSlice.js
│
├── components/
│   ├── AddLeave.jsx
│   ├── LeaveList.jsx
│   ├── LeaveCard.jsx
│   └── SearchFilter.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

# ⚙️ Installation

### Install Dependencies

```
npm install
```

### Run JSON Server

```
npx json-server --watch db.json --port 3000
```

### Run React App

```
npm run dev
```

---



# 👨‍💻 Author

**Manthan Randeri**
Full Stack Development Student
Red & White Institute – Surat


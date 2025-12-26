# Dynamic Form Builder (React + Tailwind CSS)

## 📌 Overview
This project implements a **schema-driven dynamic form builder** using **React** and **Tailwind CSS**.  
The form is generated dynamically from a JSON schema and supports validation, nested fields, and flexible layouts.

The goal of this assignment is to demonstrate:
- Dynamic rendering
- Controlled components
- Clean component abstraction
- Form validation
- UI/UX best practices

---

## ✨ Features
- Dynamic form generation from JSON schema
- Supports input types:
  - Text
  - Select
  - Checkbox
- Required field validation with inline error messages
- Nested JSON structures (group fields)
- Row-based layout (50/50 split)
- Add new fields dynamically
- Display submitted data in a separate output card
- Modern glassmorphism UI using Tailwind CSS

---

## 🛠 Tech Stack
- **React (Vite)**
- **Tailwind CSS**
- **PostCSS**
- **JavaScript (ES6+)**

---

## 📦 Packages Used
| Package | Purpose |
|------|-------|
| react | UI library |
| react-dom | React DOM rendering |
| tailwindcss | Utility-first CSS framework |
| @tailwindcss/postcss | Tailwind PostCSS plugin |
| autoprefixer | Vendor prefixing |
| postcss | CSS processing |
| vite | Build tool |

---

## 🚀 Setup Instructions

### 1. Clone the repository
```bash
git clone <repo-url>
cd form-builder-app
npm install
npm run dev
visit - http://localhost:5173


# Short Note
This assignment demonstrates a dynamic form builder built using React and Tailwind CSS.
The form is generated from a JSON schema, allowing fields to be added, modified, or grouped without changing the UI code.

Key features include dynamic field rendering, required field validation with inline error messages, support for nested form sections, and a clean, modern user interface. Submitted form data is displayed separately to ensure good usability and clarity.

The solution is designed with clean code practices, reusable components, and scalability in mind, closely reflecting real-world frontend development scenarios.

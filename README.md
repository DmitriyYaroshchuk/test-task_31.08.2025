# 💻 UI Component System with Storybook

A lightweight and reusable **UI component library** built with **React**, **TypeScript**, and **Storybook**.  
Includes custom components like smart Input, Toast notifications, and a Sidebar Menu — fully interactive and documented.

---

## 🚀 Features

- ⚛️ **Smart Input**: clearable, password visibility toggle
- 🔔 **Toast Notifications**: auto-dismiss with animation
- 📚 **Sidebar Menu**: nested structure, animated slide-in/out
- 🧩 Fully documented with **Storybook**
- ⚙️ Typed with **TypeScript**
- 🎯 Integrated with **React Hook Form**
- 💨 **Framer Motion** animations

---

## 📁 Components Overview

### 📥 Input

- Supports `text`, `password`, `number`
- Optional `clearable` button
- Toggle password visibility
- Integrates with `react-hook-form`

### 🔔 Toast

- Appears bottom-right
- Auto-dismiss with timeout
- Optional close button
- Framer Motion animation

### 📚 Sidebar Menu

- Slide-in from right
- 1–2 levels of nested items
- Click outside to close
- Expandable/collapsible

---

## 📸 Screenshots


### Input Examples

| Input Text                                                  | Clearable Input Text |
|------------------------------------------------------------------------|-------------------|
| ![Input Text](./public/screenshots/input-text.png) | ![Clearable Input Text](./public/screenshots/clearable-input-text.png) |

| Hide Password Input | Show Password Input |
|----------------------|-------------------|
| ![Hide Password Input](./public/screenshots/hide-input-pass.png) | ![Show Password Input](./public/screenshots/show-input-pass.png) |

| React Hook Form Email | Input Number |
|----------------------|-------------------|
| ![React Hook Form Email](./public/screenshots/react-hook-from-input-email.png) | ![Input Number](./public/screenshots/input-number.png) |


### Toast Example

| Info                                                          | Success                                                 |
|---------------------------------------------------------------|---------------------------------------------------------|
| ![React Hook Form Email](./public/screenshots/toast-info.png) | ![Input Number](./public/screenshots/toast-success.png) |

| Warning                                                          | Error                                                 |
|------------------------------------------------------------------|-------------------------------------------------------|
| ![React Hook Form Email](./public/screenshots/toast-warning.png) | ![Input Number](./public/screenshots/toast-error.png) |


### Sidebar Menu

| Open                                                 | Close                                                           |
|------------------------------------------------------|-----------------------------------------------------------------|
| ![Input Text](./public/screenshots/sideBar-open.png) | ![Clearable Input Text](./public/screenshots/sideBar-close.png) |


## 📦 Tech Stack

- ✅ React + Vite
- ✅ TypeScript
- ✅ Storybook
- ✅ Framer Motion
- ✅ React Hook Form
- ✅ ESLint + Prettier

---

## 📖 Getting Started

```bash
# Install dependencies
npm install

# Run Storybook
npm run storybook
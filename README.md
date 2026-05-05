# 🧾 Expense Tracker (React + Vite)
A simple yet powerful **Expense Tracker App** built with React and Vite.
It allows users to add, filter, and manage expenses with persistent storage using **LocalStorage**.
## 🚀 Features
* ➕ Add new expenses (Title, Category, Amount)
* ✅ Form validation (required fields, minimum length, positive amount)
* 📂 Filter expenses by category
* 🧮 Automatic total expense calculation
* 💾 Data persistence using **LocalStorage**
* 🔁 Real-time UI updates with React state
* 🧩 Custom Hooks (e.g., filtering logic)
* ♻️ Reusable components (Input fields, Select, Table)
## 🛠️ Tech Stack
* ⚛️ React
* ⚡ Vite
* 🎨 CSS
* 🧠 Custom Hooks
* 💾 LocalStorage API
## 📂 Project Structure
src/
│
├── Components/
│   ├── InputForm.jsx
│   ├── DataList.jsx
│   ├── TextField.jsx
│   ├── Select.jsx
│
├── Hooks/
│   └── useFilter.js
│
├── App.jsx
└── main.jsx
## ⚙️ Installation & Setup
Clone the repository:
git clone https://github.com/your-username/expense-tracker.git
Go to project directory:
cd expense-tracker
Install dependencies:
npm install
Run development server:
npm run dev
## 💡 How It Works
* Form inputs are controlled using React state
* Validation logic ensures correct user input
* Custom hook `useFilter` handles filtering logic
* Expenses are stored in **LocalStorage**, so data persists after refresh
* Table dynamically updates with filtered data and total calculation
## 🔥 Learning Highlights
This project demonstrates:
* Controlled Components in React
* Custom Hooks
* Form Handling & Validation
* State Management
* Data Persistence (LocalStorage)
* Component Reusability
## 📌 Future Improvements
* ✏️ Edit expenses
* ❌ Delete expenses
* 📊 Charts & analytics
* 🔐 Authentication
## 🤝 Contributing
Feel free to fork this repo and improve it. Pull requests are welcome!
## 📄 License
This project is open-source and available under the MIT License.
## 👨‍💻 Author
**Syed Muhammad Akmal**
Frontend Developer (React)
⭐ If you like this project, give it a star!

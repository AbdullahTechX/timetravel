# ⏳ TimeTraveler

TimeTraveler is a responsive and interactive digital timeline web application that enables users to visualize historical events, personal memories, or future goals in an engaging way.  
It features secure user authentication using MySQL for account management, while events are stored locally via JavaScript for simplicity.  
Built with HTML, CSS, Bootstrap, JavaScript, and PHP, the application ensures a modern, mobile-friendly design.

---

## 🚀 Features

- **User Authentication** – Secure signup and login with MySQL.
- **Event Management** – Add, view, and delete timeline events.
- **Local Storage** – Events are stored in the browser using JavaScript.
- **Responsive Design** – Mobile-friendly layout with Bootstrap.
- **Interactive UI** – Smooth navigation and clean interface.

---

## 🛠️ Tech Stack

- **Frontend:** HTML, CSS, Bootstrap, JavaScript  
- **Backend:** PHP  
- **Database:** MySQL (for `users` table only)  
- **Storage:** LocalStorage (for event data)

---

## 🗄️ Database

The project uses **MySQL** to store user account information securely.  
Event data is **not** stored in the database — it is managed locally via JavaScript to keep the project simple.

**Database Name:** `time_travel`  
**Table:** `users`  
**Users Table Structure:**
| Column      | Type         | Description                  |
|-------------|--------------|------------------------------|
| id          | INT (PK)     | Auto-increment unique ID     |
| username    | VARCHAR(100) | User's name                  |
| email       | VARCHAR(150) | User's email address         |
| password    | VARCHAR(255) | Hashed user password         |

---

## 👨‍💻 Author

Abdullah
Full Stack Developer
🌐 GitHub: AbdullahTechX

---

## 📜 License

This project is for academic and educational purposes only.
Please reference appropriately if used or modified.
Licensed under the MIT License.   
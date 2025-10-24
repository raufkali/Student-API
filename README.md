Student-API is a backend RESTful service built to handle student data such as name, age, department, and grades.
It supports secure user authentication and full CRUD operations, ensuring each user can manage student records privately.
The project is built using Node.js, Express.js, and MongoDB with modular and scalable architecture.

🔧 Features
✅ User registration and login system
✅ JWT authentication for secure access
✅ CRUD operations for student records
✅ Data validation and error handling middleware
✅ Environment-based configuration with .env
✅ Built with Node.js, Express.js, and MongoDB

🗂️ Project Structure
/config # MongoDB connection setup
/controllers # Business logic for users and students
/middleware # Authentication and error handling middleware
/models # Mongoose schemas for users and students
/routes # User and student API routes
/server.js # Entry point for Express app
.env # Environment variables

⚙️ Getting Started
1️⃣ Clone the Repository
```bash
git clone https://github.com/raufkali/Student-API.git
cd Student-API
```
2️⃣ Install Dependencies
```bash
npm install
```
3️⃣ Configure Environment Variables
```bash
Create a .env file in the project root and add the following:
PORT=5000
MONGO_URI=mongodb://localhost:27017/studentAPI
JWT_SECRET=your_jwt_secret
```
4️⃣ Start the Server
```bash
npm run dev
```
# Server will start on http://localhost:5000

🧠 API Endpoints
👤 User Routes
POST   /api/users/register     # Register a new user  
POST   /api/users/login        # Log in existing user  
GET    /api/users/me           # Get current user info (protected)

🎓 Student Routes
GET    /api/students           # Get all students (protected)  
POST   /api/students           # Add a new student (protected)  
GET    /api/students/:id       # Get a specific student (protected)  
PUT    /api/students/:id       # Update a student (protected)  
DELETE /api/students/:id       # Delete a student (protected)

🧰 Tech Stack
Backend: Node.js + Express.js
Database: MongoDB (Mongoose ODM)
Authentication: JWT
Environment: dotenv
Version Control: Git & GitHub

🧩 Why I Built It
To strengthen backend API development skills
To implement authentication and CRUD operations in a real-world project
To understand data modeling and validation with Mongoose
To build a reusable API for student management systems

👤 Author

Rauf Ahmad — Computer Science Student & MERN Stack Developer
GitHub: @raufkali

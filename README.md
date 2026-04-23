# 🌍 Wanderlust - Travel Listing & Booking Platform

Wanderlust is a full-stack web application inspired by Airbnb that allows users to explore, create, and manage travel accommodation listings. It provides a seamless experience for discovering places, adding properties, and interacting with listings through reviews and ratings.

---

## ✨ Features

- 🔐 User Authentication (Signup/Login/Logout)
- 🏠 Create, Edit, and Delete Listings
- 🖼️ Image Upload & Storage (Cloudinary)
- ⭐ Reviews and Ratings System
- 🔎 Search and Filter Listings
- 📱 Fully Responsive UI
- ⚙️ MVC Architecture for clean code structure

---

## 🛠️ Tech Stack

### Frontend
- HTML, CSS, JavaScript
- EJS (Embedded JavaScript Templates)
- Bootstrap

### Backend
- Node.js
- Express.js

### Database
- MongoDB (MongoDB Atlas)

### Other Tools & Services
- Cloudinary (Image Storage)
- Mapbox API (Maps & Location)
- Passport.js (Authentication)
- Joi (Validation)
- Express Session & Cookies

---

## 📂 Project Structure
Wanderlust-app/
│── models/ # Database schemas
│── routes/ # Application routes
│── controllers/ # Business logic
│── views/ # EJS templates
│── public/ # Static files (CSS, JS)
│── utils/ # Helper functions
│── app.js # Entry point


---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
1. git clone https://github.com/jeetu-programmer7887/Wanderlust-app.git
cd Wanderlust-app

2. npm install

3. Setup environment variables
ATLASDB_URL=your_mongodb_connection_string
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_api_key
CLOUD_API_SECRET=your_api_secret
SECRET=your_session_secret

4. npm start

5. Run on
http://localhost:8080


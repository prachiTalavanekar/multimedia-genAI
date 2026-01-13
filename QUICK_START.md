# 🚀 Quick Start Guide - GenCreative AI

## ✅ Current Status

**Frontend is RUNNING!** 🎉
- URL: http://localhost:5173
- The UI is accessible now

**Backend needs MongoDB** ⚠️
- MongoDB is required for the backend to work
- Follow the setup below

---

## 🗄️ MongoDB Setup (Required for Backend)

### Option 1: MongoDB Atlas (Recommended - FREE & Easy)

1. **Sign up for MongoDB Atlas**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Create a free account

2. **Create a Free Cluster**
   - Click "Build a Database"
   - Choose "FREE" tier (M0)
   - Select a cloud provider and region
   - Click "Create Cluster"

3. **Setup Database Access**
   - Go to "Database Access" in left menu
   - Click "Add New Database User"
   - Create username and password (save these!)
   - Set privileges to "Read and write to any database"

4. **Setup Network Access**
   - Go to "Network Access" in left menu
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Confirm

5. **Get Connection String**
   - Go to "Database" in left menu
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - It looks like: `mongodb+srv://username:<password>@cluster.xxxxx.mongodb.net/`

6. **Update .env File**
   - Open `.env` file in the root directory
   - Replace the MONGODB_URI line with:
   ```
   MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/gencreative-ai?retryWrites=true&w=majority
   ```
   - Replace YOUR_USERNAME, YOUR_PASSWORD, and YOUR_CLUSTER with your actual values

### Option 2: Local MongoDB Installation

1. **Download MongoDB**
   - Windows: https://www.mongodb.com/try/download/community
   - Install MongoDB Community Server

2. **Start MongoDB**
   - MongoDB should start automatically
   - Or run: `mongod` in terminal

3. **Verify**
   - The default connection string in `.env` should work:
   ```
   MONGODB_URI=mongodb://localhost:27017/gencreative-ai
   ```

---

## 🎯 Starting the Application

### Current Running Services:
- ✅ **Frontend**: http://localhost:5173 (RUNNING)

### Start Backend:

**In a NEW terminal window:**

```bash
# Make sure you're in the project root directory
cd path/to/gencreative-ai-platform

# Start the backend server
npm run server
```

The backend will start on: http://localhost:5000

---

## 🌐 Access the Application

Once both frontend and backend are running:

1. **Open your browser**: http://localhost:5173

2. **Register a new account**:
   - Click "Get Started" or "Sign Up"
   - Fill in your details
   - Choose role: Seller or Admin

3. **Start using the platform**:
   - Upload products
   - Generate AI content
   - View analytics

---

## 📝 Default Test Credentials (After Registration)

You can create test accounts with these roles:
- **Seller Account**: For product management and AI generation
- **Admin Account**: For system administration

---

## 🔧 Troubleshooting

### Frontend Issues:
- **Port 5173 already in use**: 
  - Stop other Vite apps or change port in `client/vite.config.js`

### Backend Issues:
- **MongoDB connection error**:
  - Verify MongoDB is running
  - Check connection string in `.env`
  - Ensure network access is configured (Atlas)

- **Port 5000 already in use**:
  - Change PORT in `.env` file
  - Update VITE_API_URL in `client/.env`

### General Issues:
- **Dependencies error**: Run `npm install` in root and `cd client && npm install`
- **Environment variables**: Ensure `.env` files exist in root and `client/` directories

---

## 📦 Project Structure

```
gencreative-ai-platform/
├── client/              # Frontend (React + Vite) - RUNNING ✅
│   ├── src/
│   │   ├── pages/      # All pages
│   │   ├── components/ # Reusable components
│   │   ├── services/   # API services
│   │   └── App.jsx     # Main app
│   └── .env            # Frontend config
├── server/             # Backend (Express + MongoDB)
│   ├── models/         # Database models
│   ├── controllers/    # Business logic
│   ├── routes/         # API routes
│   └── server.js       # Server entry
├── .env                # Backend config
└── package.json        # Root dependencies
```

---

## 🎨 Features Available

Once running, you can:
- ✅ User registration and login
- ✅ Product management (CRUD)
- ✅ Image upload
- ✅ AI Studio (8 AI tools)
- ✅ Asset library
- ✅ Analytics dashboard
- ✅ Brand settings
- ✅ Role-based access

---

## 🆘 Need Help?

1. Check the logs in the terminal
2. Verify all environment variables are set
3. Ensure MongoDB is accessible
4. Check firewall settings

---

## 🎉 Next Steps

1. ✅ Frontend is running - you can see the UI now!
2. ⏳ Setup MongoDB (follow guide above)
3. ⏳ Start backend server
4. 🚀 Start creating amazing AI content!

---

**Current Status**: Frontend is live at http://localhost:5173
**Next**: Setup MongoDB and start the backend server

# EchoTube

A full-stack YouTube–Twitter hybrid platform built with the MERN stack, featuring video sharing and short-form text posts (tweets).

**Live Demo:** https://youtube-twitter.vercel.app
**Backend API:** https://backendyoutube-production.up.railway.app/api/v1

---

## Features

- **User Authentication** — Secure signup/login with JWT-based auth
- **Video Sharing** — Upload, publish, and watch videos with titles, descriptions, and thumbnails
- **Tweets** — Create, edit, and delete short-form text posts
- **Likes & Engagement** — Like tweets and videos, view engagement counts
- **User Profiles** — View a user's posted tweets and videos in one place
- **Media Storage** — Video files, thumbnails, and avatars hosted via Cloudinary

---

## Tech Stack

**Frontend**
- React.js
- Deployed on Vercel

**Backend**
- Node.js + Express.js
- MongoDB with Mongoose (hosted on MongoDB Atlas)
- JWT for authentication
- Deployed on Railway

**Media**
- Cloudinary for video/image storage and delivery

---

## Project Structure

```
EchoTube/
├── Backend/
│   ├── src/
│   │   ├── controllers/     # Route logic (tweets, videos, users, etc.)
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API route definitions
│   │   ├── utils/           # Helper functions (error handling, response formatting, etc.)
│   │   ├── db/               # Database connection
│   │   └── index.js         # App entry point
│   └── .env                 # Environment variables (not committed)
└── Frontend/
    └── ...                  # React application
```

---

## Getting Started Locally

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas account
- Cloudinary account

### Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in the `Backend` folder:
```
MONGODB_URL=your_mongodb_connection_string
PORT=8000
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
JWT_SECRET=your_jwt_secret
```

Run the server:
```bash
npm run dev
```

### Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

---

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/tweets` | Create a new tweet |
| PATCH | `/api/v1/tweets/:tweetId` | Update a tweet |
| DELETE | `/api/v1/tweets/:tweetId` | Delete a tweet |
| GET | `/api/v1/tweets/user/:userId` | Get all tweets by a user |

*(Add video, user, and like routes here as needed)*

---

## Roadmap / Future Improvements

- [ ] Add comments on videos and tweets
- [ ] Implement search functionality
- [ ] Add notifications for likes/follows
- [ ] Improve mobile responsiveness

---

## Acknowledgments

This project was built on top of an open-source base repository, which was then extended and customized as part of my learning process while studying full-stack development (MERN).

## Author

Built by Muhammad Haris — final-year Computer Science student, MERN stack developer.

## License

This project is for educational/portfolio purposes.

# Authentication API Documentation

## Available Endpoints

### 1. Sign Up (User Registration)
**POST** `/api/auth/signup`

**Request Body:**
```json
{
    "fullName": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123!",
    "confirmPassword": "SecurePass123!"
}
```

**Response:**
```json
{
    "success": true,
    "message": "Account created successfully",
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
        "id": "1234567890",
        "fullName": "John Doe",
        "email": "john@example.com"
    }
}
```

---

### 2. Login
**POST** `/api/auth/login`

**Request Body:**
```json
{
    "email": "john@example.com",
    "password": "SecurePass123!"
}
```

**Response:**
```json
{
    "success": true,
    "message": "Login successful",
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
        "id": "1234567890",
        "fullName": "John Doe",
        "email": "john@example.com"
    }
}
```

---

### 3. Forgot Password - Send Reset Code
**POST** `/api/auth/forgot-password`

**Request Body:**
```json
{
    "email": "john@example.com"
}
```

**Response:**
```json
{
    "success": true,
    "message": "Reset code sent to email",
    "resetCode": "123456"
}
```

*Note: Reset code is logged to console for testing. In production, send via email.*

---

### 4. Verify Reset Code
**POST** `/api/auth/verify-reset-code`

**Request Body:**
```json
{
    "email": "john@example.com",
    "code": "123456"
}
```

**Response:**
```json
{
    "success": true,
    "message": "Code verified successfully"
}
```

---

### 5. Reset Password
**POST** `/api/auth/reset-password`

**Request Body:**
```json
{
    "email": "john@example.com",
    "code": "123456",
    "newPassword": "NewSecurePass456!",
    "confirmPassword": "NewSecurePass456!"
}
```

**Response:**
```json
{
    "success": true,
    "message": "Password reset successfully"
}
```

---

### 6. Get User Profile (Protected)
**GET** `/api/auth/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
    "success": true,
    "user": {
        "id": "1234567890",
        "fullName": "John Doe",
        "email": "john@example.com",
        "createdAt": "2026-03-29T10:30:00.000Z"
    }
}
```

---

### 7. Logout
**POST** `/api/auth/logout`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
    "success": true,
    "message": "Logout successful"
}
```

---

## Key Features

✅ **User Registration** - Sign up with email and password  
✅ **User Login** - Secure JWT-based authentication  
✅ **Password Hashing** - Uses bcryptjs for secure storage  
✅ **JWT Tokens** - Stateless authentication tokens  
✅ **Forgot Password Flow** - Reset code verification (6-digit OTP)  
✅ **Protected Routes** - Middleware to verify JWT tokens  
✅ **User Profile** - Access authenticated user data  
✅ **Input Validation** - Comprehensive error checking  

---

## Configuration

Update your `.env` file:
```
JWT_SECRET=your_jwt_secret_key_change_this_in_production_12345
JWT_EXPIRE=7d
PORT=3000
NODE_ENV=development
```

---

## File Structure

```
├── index.js              # Main server file
├── authRoutes.js         # Authentication endpoints
├── authMiddleware.js     # JWT verification middleware
├── userDB.js             # User data management (JSON file based)
├── package.json          # Dependencies
├── .env                  # Environment variables
└── users.json            # User storage (auto-created)
```

---

## Testing with cURL/Postman

### Sign Up Example:
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Test User","email":"test@example.com","password":"Test123!","confirmPassword":"Test123!"}'
```

### Login Example:
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"Test123!"}'
```

### Access Protected Route:
```bash
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer <your_token_here>"
```

---

## Security Notes

⚠️ **Production Recommendations:**
- Use a proper database (MongoDB, PostgreSQL) instead of JSON file
- Add email verification with actual email sending
- Implement rate limiting on auth endpoints
- Use HTTPS only
- Add CORS configuration if needed
- Store JWT_SECRET securely (use environment-specific vaults)
- Implement refresh tokens for better security
- Add account lockout after failed login attempts
- Add password strength validation

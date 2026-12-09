# How to create a JWT token after successfully login?

Understand the complete flow:
```text
React frontend (User enters mail and password)
⬇️ (POST api/auth/login)
Express Backend (Checks email and password against mongoDB)
⬇️
Create JWT (jwt.sign() creates a token using user information and a secret key.
⬇️
Browser stores cookie (The jwt is stored in HttpOnly cookie.)
⬇️
Express middleware (Reads the cookie and verifies the JWT using jwt.verify()
⬇️
Access granted (if valid user can access protected route)
```

Install required packages:
```bash
npm install jsonwebtoken cookie-parser;
npm install -D @types/jsonwebtoken @types/cookie-parser;
```

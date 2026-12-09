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
npm install jsonwebtoken cookie-parser
npm install -D @types/jsonwebtoken @types/cookie-parser
```
- jsonwebtoken: to create and verify jwt tokens.
- cookie-parser: to read cookies from incoming requests.

- Create a JWT token - utils/token.ts
```ts
import jwt from "jsonwebtoken"

export function createToken(userId: string){
  const token = jwt.sign(
      { userId },
      process.env.JWT_SECRET!,
      { expiresIn: "1d" }
  };
  return token;
}
```
- jwt.sign(payload, secretKey, options)
- payload = user information stored in the token.
- secretKey = Used to sign in the token.
- expriesIn = Token expiration time.


# Store the JWT in cookie:
- Example login controller
```ts
//in successfull condition after
import createToken from "../utils/token.ts";
const token = createToken(user._id.toString());

res.cookie("token", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 24 * 60 * 60 * 1000,
});

```
- "token" cookie name
- httpOnly: javaScript can't access this cookie.
- secure: Cookie is sent over only HTTPS.
- maxAge: Cookie lifetime in milliseconds.

# Configure Express to read cookies 
- in index.ts
```ts
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  creadentials: true
  }
));

app.use(express.json());
app.use(cookieParser());
```
- app.use(cookieParser()); it allows express to read incoming cookies using `req.cookies`
```ts
const token = req.cookie.token;
```

# Verify JWT using middleware
- middleware/authMiddleware.ts

```ts
try{
  const token = req.cookie.token;
  if(!token){
     res.status(401).json({
       message: "Login first"
     });
  }
  const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET!,
  { algorithm: ["HS256"] }
  ) as jwt.JwtPayload;

// Store user ID for next handler
   res.locals.userId = decoded.userId;

   next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
}
```
- jwt.verify() checks:

- Whether the signature is valid.
- Whether the token has expired.
- Whether the token has been modified.

- next() if the request is valid then continue to next function or else receives 401 response.
- 
- The payload contains:

{
  "userId": "12345",
  "iat": 1796800000,
  "exp": 1796886400
}


- userId – Your custom data.
- iat – Issued At (when token was created).
- exp – Expiration time.

jwt.JwtPayload is a typescript type provided by the jsonwebtoken and it describes the structure of the data inside a decoded JWT.

jwt.verify() can return different types of values, including a string or an object.

jwt.JwtPayload tells TypeScript to treat the decoded result as a JWT payload object.

Now you can access:
const userId = decoded.userId;

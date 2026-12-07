# What is JWT?
JWT (JSON Web Token) is a signed string the server gives you after you login.You send it with every later request to prove who you are, so the server doesn't need you to login each time.

A JWT has three parts seperated by dots:
```text
xxxxx.yyyyy.zzzzz
header.payload.signature
```
- Header = The signing algorithm (for example HS256)
- Payload = Data about the user, such as `userId` and an expiry time.
- Signature = A hash of the header and payload made with your secret key.

The payload is only encoded, not encrypted. Anyone can read it, so never put passwords or secrets in it. The signature is what makes it trustworthy: If someone changes the payload, the signature no longer matches, and the server rejects the token.

**How The login flow works:**

1. Register: POST /api/auth/register > password is hashed and saved in MongoDB.
2. Login: POST /api/auth/login > server checks password, returns a JWT
3. Later: GET /api/todos Header: Authorization: Bearer <token> > middleware verifies the token, finds the user, allows the request.

`jsonwebtoken` creates and verifies tokens.

`bcryptjs` hashes passwords, beacuse passwords must never be stored as plain text.

# What is JWT?
JWT (JSON Web Token) is a signed string the server gives you after you login.You send it with every later request to prove who you are, so the server doesn't need you to login each time.

A JWT has three parts seperated by dots:
```text
xxxxx.yyyyy.zzzzz
header.payload.signature
```
- Header = Conatains the token type and signing algorithm (for example HS256)
- Payload = Data about the user, such as `userId` and an expiry time.
- Signature = A hash of the header and payload made with your secret key.

The payload is only encoded, not encrypted. Anyone can read it, so never put passwords or secrets in it. The signature is what makes it trustworthy: If someone changes the payload, the signature no longer matches, and the server rejects the token.

**How The login flow works:**

1. Register: POST /api/auth/register > password is hashed and saved in MongoDB.
2. Login: POST /api/auth/login > server checks password, returns a JWT
3. Later: GET /api/todos Header: Authorization: Bearer <token> > middleware verifies the token, finds the user, allows the request.

`jsonwebtoken` creates and verifies tokens.

`bcryptjs` hashes passwords, beacuse passwords must never be stored as plain text.

**Signature:**

A signature algorithm is a method used to generate the JWT signature using a secret key or private key.

|Algorithm|Type|Description|
|---------|----|-----------|
|HS256|Symmetric|Uses the same secret key to sign and verify|
|HS384|Symmetric|Uses the same secret key with SHA-384|
|HS512|Symmetric|Uses the same secret key with SHA-512|
|RS256|Asymmetric|Uses a private key to sign and a public key to verify|
|ES256|Asymmetric|Uses elliptic curve cryptography|

### How does HS256 work?
- Lets take my Todo application as an example:
- When a user logs in successfullt, the server generates a JWT.
```js
const token = jwt.sign(
  { userId: user._id },
  process.env.JWT_SECRET,
  { expiresIn: "1d" }
);
```
- Here, userId: Data stored in the payload.
- process.env.JWT_SECRET: Secret key used for signing.
- expiresIn: Token expiration time.
- HS256: Common default algorithm when using jsonwebtoken with a secret.

- jwt.sign() is a method provieded by jsonwebtoken library. It is used to generate a JWT by creating a digital signature using secret key.
- `jwt.sign(payload, secretOrPrivateKey, options);` 

**Important:**

The combination of Header + Payload + Secret Key generates the JWT signature, which together forms the complete token like header + payload + signature.

If someone modifies the payload but they can't produce the correct signature without the secret key.

After successful login, the JWT should be stored on the client side, so the client can send it with future API requests.

JWT components are readable by anyone who possesses the token. However, attackers cannot modify the token and generate a valid signature without the secret key. The backend verifies the signature before granting access to protected resources.

- HS256: HMAC using SHA-256 (High-based Message Authentication Code with Secure Hash Algorithm 256-bit).
- RS256: RSA using SHA-256 (Rivest-Shamir-Adleman with Secure Hash Algorithm 256-biy).

# Secret Key (HS256)
A secret key is a shared key used for both signing and verifing JWTs.
- `jwt.sign()` uses the secret key to generate the signature.
- `jwt.verify()` uses the same secret key to verify the signature.
- Which is called Symmetric algorithm

  
```ts
const token = jwt.sign(
  { userId: user._id },
  process.env.JWT_SECRET!
);

const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET!
);
```

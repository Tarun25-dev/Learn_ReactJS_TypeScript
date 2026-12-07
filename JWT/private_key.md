
# Private Key (RS256) 
A private key is part of a pair of cryptographic keys:
1. Private key
2. Public key

They have different purposes:
- Private key used to sign the JWT.
- Public key used to verify the JWT (can be shared).
- Which is called as Asymmetric algoritm.

Signin:
```js
const token = jwt.sign(
  { userId: user._id },
  PRIVATE_KEY,
  { algorithm: "RS256" }
);
```
- For secret key like HS256 it is default common type used in jwt if we want RS256 or any then must declare with algorithm.

Verification:

```js
const decoded = jwt.verify(
  token,
  PUBLIC_KEY,
  { algorithms: ["RS256"] }
);
```
- RS256 is particularly useful when multiple services need to verify tokens without having access to the signing private key.

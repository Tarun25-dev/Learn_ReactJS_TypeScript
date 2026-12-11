# WorkFlow

```text
React Frontend (Register, login, logout)
↓↑
Express Backend (Routes, Controllers, Middlewares)

bcrypt                                       JWT
(password hashing and comparison)        (Token creation and verification)
                                   ↓↑
MongoDB (User documents and hashed passwords)

Browser Cookie storage (HttpOnly JWT cookie)
```

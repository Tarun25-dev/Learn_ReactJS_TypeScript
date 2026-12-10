# bcrypt

bcrypt is a javaScript library and used to securely hash passwords before stroing them in MongoDB. It also helps us compare the password entered during login with the stored hashed password.

Install:
```bash
npm install bcryptjs
npm install -D @types/bcryptjs
```

Registration controller:
```ts
import bcrypt from "bcryptjs";

export async function register(req: Request, res: Response){
  const {name, email, password } = req.body;

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // save user in mongoDB
  const user = await User.create({ name, email, password: hashedPassword });

  res.status(201).json({ message: "Registration successful"});
}
```
- password: hashedPassword, password represents object property name and that match User schema and hasedPassword is the value that we assigned to password.
- bcrypt.hash() creates password into hashed password.
- brcypt.hash(password, 10) here 10 represents the Salt Rounds (Cost Factor).
- higher value represnt for higher computational work and lower value represent for lower computational work.
- The right value depends on the servers performance to your application.

# How to use bcrypt during login?
- During login, the user enters their original password again.
- But MongoDB contains only the hashed password.
- How do we compare them?
- We use:
```ts
bcrypt.compare(enteredPassword, user.password);
```
- Example:
```ts
const isMatch = await bcrypt.compare( password, user.password );
if(!isMatch){
  return res.status(401).json({ message: "Invalid Password" });
}
```

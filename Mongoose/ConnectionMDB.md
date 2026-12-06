```ts
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const startServer = async () => {
  try {
     await mongoose.connect(process.env.MONGO_URI!);
     console.log("MongoDB connected");
     app.listen(5000, () => {
       console.log("Server running on port 5000");
     });
  catch (error) {
     console.error("Failed to start server:", error);
  }
};

startServer();
```
- In your .env file:

```env
MONGO_URI=connection string 
```

Important: `await mongoose.connect()` ensure your database connection is established before the server starts accepting the requests.

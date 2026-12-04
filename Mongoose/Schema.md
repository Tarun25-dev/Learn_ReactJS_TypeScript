1. Schema: A schema defines the structure of your data.
- For example, every todo in your app should have:
- `title = String` and `done = boolean`
```ts
import mongoose from "mongoose";
const todoSchema = new mongoose.Schema({
  title: {
      type: String,
      required: true,
  },
  done: {
      type: boolean,
      default: false,
  },
});
```
- Think of a schema as a blueprint for your todo data.

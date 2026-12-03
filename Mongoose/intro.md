# What is Mongoose?

- Mongoose is an ODM(Object Data Modeling) library for MongoDB and Node.js.
- Mongoose is an ODM library that provides **schemes** and **models** to interact with MongoDB easily from a node.js application.

- In simple words:

Mongoose helps us connect our node.js application to MongoDB and work with database data using javascript or typescript objects.

### Why do we need Mongoose?

- Imagine your building todo app.
- Your todo app looks like this:
```js
{
title: "Learn Mongoose",
done: false
}
```
- You want to save this todo in MongoDB.
- Without Mongoose, you can use the MongoDB native driver, but you need to handle more of the database interaction yourself.
- With Mongoose, you can define the structure of your data and use simple methods to create, read, update, and delete records.

```text
React frontend (User adds aa todo)
⬇️
Express + Node.js (Receives API request)
⬇️
Mongoose (Schema, Model and Database operations)
⬇️
MongoDB Atlas (Store your Todo Documents)
```

### Three Important Mongoose concepts

- Schema
- Model
- Document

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

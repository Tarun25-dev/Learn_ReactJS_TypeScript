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
},
  {
  timestamps: true,                                     
  }
);

const Todo = mongoose.model("Todo", todoSchema);

export default Todo;

What does timestamps: true do?
It automatically creates two fields:
1. createdAt 
2. updatedAt

Example:
{
  "_id": "674a12345678901234567890",
  "title": "Learn Mongoose",
  "done": false,
  "createdAt": "2026-12-02T10:00:00.000Z",
  "updatedAt": "2026-12-02T10:00:00.000Z"
}
You dont need to create these timestamps.

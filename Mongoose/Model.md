2. **Model:**

**A model is object created from a Schema that allows us to interact with a MongoDB collection.(Perform CRUD operations)**

```ts
const Todo = mongoose.model("Todo", todoSchema);
const Todo = mongoose.model("Todo", todoSchema, "todos");
```
- Todo is the Model name also if there is no thrid argument then it takes model name as collection name.
- todoSchema is the Schema we created.
- todos is the collection name.

- For example:
```js
Todo.find();
Todo.create();
Todo.findById();
Todo.findByIdAndDelete();
```
- Think of a model as a Manager that works with your Todo collection.

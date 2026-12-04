2. **Model:**

**A model is created from a Schema.**

**The Model is what you use to interact with the MongoDB collection.**

```ts
const Todo = mongoose.model("Todo", todoSchema);
```
- Todo is the Model name.
- todoSchema is the Schema we created.
- "Todo" is the model we use to perform database operations.
- For example:
```js
Todo.find();
Todo.create();
Todo.findById();
Todo.findByIdAndDelete();
```
- Think of a model as a Manager that works with your Todo collection.

How to use the Todo model in your routes?
Now lets use the model in your express routes.
  
# Create a Todo - POST

```ts
import Todo from "../models/Todo;
router.post("/", async(req, res) => {
  const todo = await Todo.create({
    title: req.body.title,
  });
  res.status(201).json(todo);
});
```

# Get all Todos - GET

```ts
router.get("/", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});
```

Todo.find() retrives all Todo documents from MongoDB.

# Get one Specific Todo - GET by ID

```ts
router.get("/:id", (req, res) => {
  const todo = await Todo.findById(req.params.id);
  res.json(todo);
});
```
- findById() searches for a document using its MongoDB _id.

# Update a Todo - PATCH

```ts
router.patch("/:id", async(req, res) => {
  const todo = await Todo.findByIdAndUpdate(
  req.params.id,
  req.body,
  {new: true}
  );
 res.json(todo);
});
```
- { new: true } tells Mongoose to return the updated document instead of the old one.

# Delete a Todo - DELETE

```ts
router.delete("/:id", async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo Deleted" });;
});
```

|Method|Purpose|
|------|-------|
|Todo.create()|Create and save a document|
|Todo.find()|Get all matching documents|
|Todo.findById()|Get one document by id|
|Todo.findByIdAndUpdate|Update a document by id|
|todo.findByIdAndDelete()|Delete a document by id|
|Todo.save()|Save changes to a document|

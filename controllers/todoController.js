const Todo = require("../models/Todo");
const Counter = require("../models/Counter");

exports.createTodo = async (req, res) => {
  const counter = await Counter.findOneAndUpdate(
    { name: "todoId" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  const todo = new Todo({
    title: req.body.title,
    completed: false,
    userId: req.user.userId, // 👈 STRING userId
    id: counter.seq
  });

  const savedTodo = await todo.save();
  res.status(201).json(savedTodo);
};

exports.getTodos = async (req, res) => {
  const todos = await Todo.find({
    userId: req.user.userId   // 👈 sirf us user ke
  });

  res.json(todos);
};

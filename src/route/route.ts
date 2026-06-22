import express from "express"
import { createTodo, deleteTodo, getAllTodo, getSingleTodo, updateTodo } from "../controller/controller";

const todoRoute = express.Router();

todoRoute.post("/create",createTodo);
todoRoute.get("/getAll",getAllTodo);
todoRoute.get("/getOne/:id",getSingleTodo);
todoRoute.delete("/delete/:id",deleteTodo);
todoRoute.put("/update/:id",updateTodo);

export default todoRoute;
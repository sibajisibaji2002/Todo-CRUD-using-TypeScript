import {Request,Response} from "express"
import todoSchema from "../model/schema";

export const createTodo = async(req:Request,res:Response)=>{
    try{
        const {title} = req.body;
        if(!title) {
            return res.status(400).json({
            success: false,
            message: "Title is required",
            });
        }
        const newTodo = await todoSchema.create({title});
        return res.status(201).json({
            success:true,
            message:"Todo created successfully",
            data:newTodo
        })
    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Todo not created"
        })
    }
}

export const getAllTodo = async(req:Request,res:Response)=>{
    try{
        const getAll = await todoSchema.find({});
        return res.status(200).json({
            success:true,
            message:"Todo fetched successfully",
            data:getAll
        })
    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Todo not fetched"
        })
    }
}

export const getSingleTodo = async(req:Request,res:Response)=>{
    try{
        const {id} = req.params;
        const getSingle = await todoSchema.findById(id);
        if(!getSingle){
            return res.status(401).json({
                success:false,
                message:"Todo not found"
            })
        }

        return res.status(200).json({
            success:true,
            message:"Todo fetched successfully",
            data:getSingle
        })
    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Todo not fetched"
        })
    }
}

export const deleteTodo = async(req:Request,res:Response)=>{
    try{
        const {id} = req.params;
    const delTodo = await todoSchema.findByIdAndDelete(id);
    if(!delTodo){
        return res.status(401).json({
            success:false,
            message:"Todo not found"
        })
    }

    return res.status(200).json({
        success:true,
        message:"Todo deleted successfully",
        data:delTodo
    })
    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Todo not fetched"
        })
    }
}

export const updateTodo = async(req:Request,res:Response)=>{
    try{
        const {title} = req.body;
        const {id} = req.params;

        const editTodo = await todoSchema.findByIdAndUpdate(id,{title},{new:true});
        if(!editTodo){
            return res.status(401).json({
                success:false,
                message:"Todo not found"
            })
        }

        return res.status(200).json({
            success:true,
            message:"Todo updated successfully",
            data:editTodo
        })
    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Todo not updated"
        })
    }
}
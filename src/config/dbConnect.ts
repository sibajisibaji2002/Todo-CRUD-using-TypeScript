import mongoose from "mongoose";

const url = "mongodb://localhost:27017/todo-app";
export const dbConnect =  async() : Promise<void> =>{
    try{
        await mongoose.connect(url as string);
        console.log(`MongoDB connected`)
    }catch(error){
        console.log(`MongoDB not connected`,error)
    }
}
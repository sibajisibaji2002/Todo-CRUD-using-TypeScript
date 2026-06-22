import mongoose, { Schema } from "mongoose";

export interface ITodo {
    title: string;
    createdAt: Date;
    updatedAt: Date;
}

const todoSchema = new Schema<ITodo>(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 100,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model<ITodo>("Todo", todoSchema);
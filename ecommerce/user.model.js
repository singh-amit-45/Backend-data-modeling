import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        lowercase:true
    },
    eamil:{
        required:true,
        uniqe:true,
        lowercase:true
    },
    passward:{
        type:String,
        required:true,
    },

},{timestamps:true})



export const User = mangoose.model("User",userSchema)


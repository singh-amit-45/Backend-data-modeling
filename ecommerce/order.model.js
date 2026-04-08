import mongoose from"mongoose";


const orderSchema = new mangoose.Schema({
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product"
    },
    quantity:{
        type:Number,
        required:true
    },
    orderPrice:{
        type:Number,
        required:true
    },
    customer:{
        type:mongooose.Schema.Types.ObjectId,
        ref:"User"
    },
    orderItems:{
        type:[orderItemSchema]
    },
    address:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:["PENDING","CANCELLED","DELIVERD"],
        default:"PENDING"
    }
},{timestamps:true})

export const order = mangoose.model("Order",orderSchema)
const mongoose=require("mongoose");
const cartSchema=new mongoose.Schema({
    user:{type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },// Make sure each cart is associated with a user
    items:[{
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },//product field stores the id of the product document
    quantity: {type:Number,required:true,min:1}
    }]
},{timestamps:true});
module.exports=mongoose.model("Cart",cartSchema);
const mongoose=require("mongoose");
const purchaseSchema=new mongoose.Schema({
    user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
    items:[{
        product:{type:mongoose.Schema.Types.ObjectId,ref:"Product",required:true},
      quantity: { type: Number,required: true}
    }],
    totalAmount:{ type: Number,required: true},
    paymentStatus:{type:String,default:"PAID"}//// later: PENDING, FAILED
  

},{timestamps:true})
module.exports = mongoose.model("Purchase", purchaseSchema);

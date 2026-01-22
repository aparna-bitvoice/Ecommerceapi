const Product= require('../models/productModel');
//const redisClient = require('../redisClient'); 
exports.createProduct=async(req,res)=>{
    try{
      const {name,price,stock}=req.body;
     const product=await Product.create({
        name,
        price,
        stock
     })
       res.status(201).json(product);
      // await redisClient.del('products'); //invalidate products cache
    }
    catch(err){
       res.status(500).json({message:"product not added",err});
    }
}
exports.getProduct=async(req,res)=>{
    try{
      //check redis cache
      // const cachedProducts=await redisClient.get('products');
      // if(cachedProducts){
      //    console.log("fetching products from redis");
      //    return res.json(JSON.parse(cachedProducts));
      // }
     // If not cached, fetch from DB

    const getproduct=await Product.find();
   // Cache the result in Redis (expire in 1 hour)
      //  await redisClient.setEx('products',3600, JSON.stringify(getproduct));
      //  console.log('Fetching products from MongoDB');
    res.json(getproduct);
    }
    catch(err) {
  res.status(500).json({ message: 'Server error. Please try again later.' });
  console.error("Error fetching products:", err); 
    }
}
exports.updateProduct=async(req,res)=>{
   try{
      const { _id, ...updatefields } = req.body;
      const updateProduct=await Product.findByIdAndUpdate(
         req.params.id,
         updatefields,
          { new: true }
      );
      // Invalidate products cache
       // await redisClient.del('products');
      res.json(updateProduct);
   }catch(err){
  res.json({ message: 'Server error. Please try again later.' });
  console.error("Error fetching products:", err); 
   }

}

exports.deleteProduct=async(req,res)=>{
   try{
      const deleteProduct=await Product.findByIdAndDelete(req.params.id);
      // Invalidate products cache
       // await redisClient.del('products');
      res.json(deleteProduct);

   }catch(err){
      res.json ({message:"server error,please try again"});
      console.error("error deleting prodct:",err);
   }
}
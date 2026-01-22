const Cart=require("../models/cartModel");
exports.addToCart=async(req,res)=>
{   
    try{
    const {productId,quantity} = req.body;
    if(!productId || quantity<=0)
        { 
            return res.json({message:"Invalid product or quantity"});
        }
   let cart=await Cart.findOne({user:req.userId});
     // Create new cart if not exist
    if(!cart){
        cart=await Cart.create({
            user: req.userId,
            items:[{ product:productId, quantity }]

        });
    }else{
        // Check if the product already exists in the cart
        const itemIndex=cart.items.findIndex(item=>item.product.toString()===productId)
        if(itemIndex >-1){
              // Product exists → update quantity
              cart.items[itemIndex].quantity +=quantity;
        }
           else{
        // Product does not exist → add new
        cart.items.push({ product: productId, quantity });
      }
      await cart.save();
    }
   res.status(200).json(cart);
  } catch (error) { 
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
    
//get user cart

exports.getCart=async(req,res)=>{
  try{
    const cart=await Cart.findOne({user:req.userId}).populate("items.product")   //replaces the product ID with the full product document.
    if(!cart) return res.json({message:"Cart not found"});
    res.json(cart);

   
  }catch(err){
   res.status(500).json({ message: "Server error", error: error.message });
  }};
  
  // Update Quantity -user manually update quantity

exports.updateQuantity = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    // validation
    if (!productId || quantity < 0) {
      return res.status(400).json({ message: "Invalid product or quantity" });
    }

    const cart = await Cart.findOne({ user: req.userId });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const itemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    )

    if (itemIndex === -1) {
      return res.status(404).json({ message: "Product not in cart" });
    }

    if (quantity === 0) {
      // ✅ remove item completely
      cart.items.splice(itemIndex, 1);
    } else {
      // ✅ replace quantity (NOT +=)
      cart.items[itemIndex].quantity = quantity;
    }

    await cart.save();
    res.status(200).json(cart);

  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};


// ------------------ Remove Item from Cart(User wants to instantly delete the product, regardless of quantity.) ------------------
  exports.removeItem=async(req,res)=>
  {
    try{
      const { productId } = req.body;
      const cart=await Cart.findOne({user:req.userId});
      if(!cart)return res.json({message:"Cart not found"});
       cart.items = cart.items.filter(item => item.product.toString() !== productId);
    await cart.save();
res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
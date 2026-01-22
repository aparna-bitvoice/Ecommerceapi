/*A User adds products to their Cart.

When they click Checkout:

The system reads the cart.

Calculates the total price.

Creates a new Order document.

Clears the cart.

The user can later view their Order history.*/

const Purchase=require("../models/purchaseModel");
const Cart=require("../models/cartModel");
const Product=require("../models/productModel")

exports.createOrder=async(req,res)=>{
    try{
      // Get user cart
    const cart=await Cart.findOne({user:req.userId}).populate("items.product");
    if(!cart ||cart.items.length===0){
         return res.status(400).json({ message: "Cart is empty" });
    }
  // Calculate total amount
  /*item is each object inside the cart.items array. It is automatically provided by JavaScript when looping using forEach().You do NOT create item manually — JavaScript passes it for you.*/
  let totalAmount=0;
  cart.items.forEach(item=>{
    totalAmount += item.product.price * item.quantity
  })
  // Create order
      
    // Clear cart after purchase
    cart.items = [];
    await cart.save();

    res.status(201).json({
      message: "Purchase successful",
      order
    });
  } catch(error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }

};


// ------------------ Get User Orders ------------------

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Purchase.find({ user: req.userId })
      .populate("items.product")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

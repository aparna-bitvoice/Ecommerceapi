const express=require('express');
const router=express.Router();
const auth = require("../middleware/authMiddleware");
const purchase=require("../controllers/purchaseController");
router.post("/checkout", auth, purchase.createOrder);
router.get("/myorders", auth, purchase.getMyOrders);
module.exports=router;
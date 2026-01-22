const express=require("express");
const router=express.Router();
const cartController=require("../controllers/cartController");
const auth=require("../middleware/authMiddleware");
router.post("/add",auth,cartController.addToCart);
router.get("/getcart",auth,cartController.getCart);
router.put("/update",auth,cartController.updateQuantity);
router.delete("/remove",auth,cartController.removeItem);
module.exports = router;   
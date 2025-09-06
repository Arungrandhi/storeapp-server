const mongoose = require("mongoose");

const OrdersSchema = mongoose.Schema({
    
    orderId: String,   // formatted order ID
    name: String,
    mobile: String,
    address: String,
    variants: [
        {
            id: String,   // product id
            name: String, // product name
            variant: {
                weight: String,
                price: String
            },
            qty: Number,
            subtotal: Number
        }
    ],
    total: Number,
    date: String,
    status: { type: String, default: "Pending" }
});

module.exports = mongoose.model("orders", OrdersSchema);

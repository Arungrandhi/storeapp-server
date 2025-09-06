const mongoose = require("mongoose")

const FlashItemsSchema = mongoose.Schema({
    name: String,
    category: String,
    description:String,
    images: [String],
    variants: [
        {
            weight: String,
            price: String
        }
    ]
})

module.exports = mongoose.model("flashitems", FlashItemsSchema)

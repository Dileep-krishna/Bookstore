const mongoose = require("mongoose")

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: String,
        required: true,
        trim: true
    },
    noOfPages: {
        type: Number,
        required: true,
        min: 1
    },
    imgUrl: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    dPrice: {
        type: Number,
        required: true,
        validate: {
            validator: function (value) {
                return value <= this.price
            },
            message: "Discount price cannot be greater than actual price"
        }
    },
    abstract: {
        type: String,
        required: true
    },
    publisher: {
        type: String,
        required: true
    },
    language: {
        type: String,
        required: true
    },
    isbn: {
        type: String,
        required: true,
        unique: true
    },
    category: {
        type: String,
        required: true
    },
    uploadImages: [{
        type: String
    }],
    userMail: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["pending", "approved", "rejected", "sold"],
        default: "pending"
    },
    boughtBy: {
        type: String,
        default: null
    }
}, {
    timestamps: true
})

const Books = mongoose.model("Books", bookSchema)
module.exports = Books

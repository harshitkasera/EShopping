const mongoose = require('mongoose')
const Schema = new mongoose.Schema({
    id: String,
    name:String,
    price: String,
    rating: String,
    desc: String,
    img: String,
    category: String
})
const product = mongoose.model('product',Schema)
module.exports = product 
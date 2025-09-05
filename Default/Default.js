const product = require("../Model/ProductModel.js")
const Data = require("../Data.js")

const data = async()=>{
    await product.deleteMany({})
    // await product.insertMany(Data)
}
module.exports = data
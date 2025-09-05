// const express=require('express')
// const mongodb = require('./DB/Connection.js')
// const path = require('path')
// const product=require('./Model/ProductModel.js')
// const data=require('./Default/Default.js')
// const cors = require('cors')
// const multer = require('multer')

// const app=express()


// app.use(express.json())
// app.use(cors())

// app.use('/Upload', express.static(path.join(__dirname, "Upload")))

// //Multer Storage configuration
// const Storage = multer.diskStorage({
//     destination: function (req, file, cb){
//         cb(null, "upload" )//save in upload folder
//     },
//     filename: function (req, file, cb){
//         const uniqueName = Date.now()+"-"+file.originalname; 
//         cb(null, uniqueName)
//     }

// })
// const upload = multer({
//     Storage: Storage
// })


// // Home Routes
// app.get('/',(req,res)=>{ 
//  res.send("hello world")
// })

// //Get all Product
// app.get("/get",async(req,res)=>{
//     try{
//         const data = await product.find({})
//         res.json(data)
//     }
//     catch(err){
//         res.json(err)
//     }
// })

// //Add product with file upload
// app.post('/add',upload.single('file'), async(req,res)=>{
//     try{
//         const {name, id, desc, rating, category}=req.body
//         const img = req.file ? req.file.filename : null;
//         console.log(img)
        
//         if(!file)
//         return res.status(400).json({error: "Image is Required"})

//        const product = await product.create({
//            name,
//            id,
//            category,
//            desc,
//            rating,
//            img
//         });
//         return  res.status(200).json({
//         message: "Product added successfully", product
//     })
    
// }
// catch(error){
//     return    res.status(500).json({message:"Product not added",error: error.message})
// }
// })


// //server Start
// const port=9800
// app.listen(port,()=>{
//     console.log(`example app listing on port ${port}`)
// })

// data()









// const express = require("express");
// const path = require("path");
// const multer = require("multer");
// const cors = require("cors");
// const Product = require("./Model/ProductModel"); // Make sure model has img field
// const data = require('./Default/Default');
// const mongodb = require("./DB/Connection"); 
// const product = require("./Data");
// const app = express();

// // Middlewares
// app.use(express.json());
// app.use(cors());

// // Call default data
// data();

// // Static folder to serve uploaded images
// app.use("/upload", express.static(path.join(__dirname, "upload")));

// // Multer storage configuration
// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, "upload"); // Save in uploads folder
//     },
//     filename: function (req, file, cb) {
//         const uniqueName = Date.now() + "-" + file.originalname;
//         cb(null, uniqueName);
//     }
// });

// const upload = multer({ storage: storage });

// // Home route
// app.get('/', (req, res) => {
//     res.send("Home Page");
// });

// // Get all products
// app.get('/get', async (req, res) => {
//     try {
//         const products = await Product.find();
//         res.json(products);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });
// // ✅ Update Product
// app.put('/update/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { img, name, category, rating, price } = req.body;

//     const newProduct = await Product.findByIdAndUpdate(
//       id,
//       { img, name, category, price, rating },
//       { new: true }
//     );

//     if (!newProduct) {
//       return res.status(404).json({ message: "Product not found" });
//     }

//     res.status(200).json({
//       message: "Product updated successfully",
//       newProduct
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: "Product not updated",
//       error: error.message
//     });
//   }
// });

// // ✅ Delete Product
// app.delete('/delete/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const deletedProduct = await Product.findByIdAndDelete(id);

//     if (!deletedProduct) {
//       return res.status(404).json({ message: "Product not found" });
//     }

//     res.status(200).json({ message: "Product deleted" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });


      

// // Add product with file upload
// app.post("/add", upload.single('file'), async (req, res) => {
//     try {
//         const { name, id, desc, rating, category } = req.body;
//         const img = req.file ? req.file.filename : null;

//         if (!img) return res.status(400).json({ error: "Image is required" });

//         const product = await Product.create({
//             name,
//             id,
//             category,
//             desc,
//             rating,
//             img
//         });

//         return res.status(200).json({
//             message: "Product added successfully",
//             product
//         });
//     } catch (error) {
//         return res.status(500).json({
//             message: "Product not added",
//             error: error.message
//         });
//     }
// });

// // Server start
// const PORT = 9800;
// app.listen(PORT, () => {
//     console.log("Server is running on port " + PORT);
// })




























const express = require("express");
const path = require("path");
const multer = require("multer");
const cors = require("cors");
const Product = require("./Model/ProductModel"); 
const mongodb = require("./DB/Connection"); 
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// Static folder to serve uploaded images
app.use("/upload", express.static(path.join(__dirname, "upload")));

// Multer storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "upload"); 
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  }
});
const upload = multer({ storage });

// ✅ Home route
app.get('/', (req, res) => {
  res.send("Home Page");
});

// ✅ Get all products
app.get('/get', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Add product (with file upload)
app.post("/add", upload.single('file'), async (req, res) => {
  try {
    const { name, category, desc, rating, price } = req.body;
    const img = req.file ? req.file.filename : null;

    if (!img) return res.status(400).json({ error: "Image is required" });

    const product = await Product.create({
      name,
      category,
      desc,
      rating,
      price,
      img
    });

    return res.status(200).json({
      message: "Product added successfully",
      product
    });
  } catch (error) {
    return res.status(500).json({
      message: "Product not added",
      error: error.message
    });
  }
});

// ✅ Update product
app.put('/update/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { img, name, category, desc, rating, price } = req.body;

    const newProduct = await Product.findByIdAndUpdate(
      id,
      { img, name, category, desc, rating, price },
      { new: true }
    );

    if (!newProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({
      message: "Product updated successfully",
      newProduct
    });
  } catch (error) {
    res.status(500).json({
      message: "Product not updated",
      error: error.message
    });
  }
});

// ✅ Delete product
app.delete('/delete/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ Server start
const PORT = 9800;
app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
});

import app from "./app.js"
import dotenv from "dotenv"
import dbConnect from "./config/db.js"
import seedAdmin from "./config/seedAdmin.js"
dotenv.config() //if we comment this line: to make process.env.PORT work
dbConnect()
seedAdmin()

const PORT=process.env.PORT || 5000
app.listen(PORT, ()=>{
console.log(`Server running on port ${PORT}`)
})


// import express from "express";
// import cors from "cors";
// import mongoose from "mongoose";

// const app = express();

// app.use(cors());
// app.use(express.json());



// async function startServer() {
//   try {
//     await mongoose.connect(
//       "mongodb://localhost:27017/ecommerceDB"
//     );

//     console.log("MongoDB Connected");

//     app.listen(5000, () => {
//       console.log("Server Started on Port 5000");
//     });
//   } catch (error) {
//     console.log(error);
//   }
// }

// startServer();



// const userSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   password: String,
// });

// const User = mongoose.model("User", userSchema);



// const productSchema = new mongoose.Schema({
//   name: String,
//   price: Number,
// });

// const Product = mongoose.model(
//   "Product",
//   productSchema
// );



// const orderSchema = new mongoose.Schema({
//   items: [
//     {
//       name: String,
//       price: Number,
//       quantity: Number,
//     },
//   ],
//   orderValue: Number,
// });

// const Order = mongoose.model(
//   "Order",
//   orderSchema
// );



// app.get("/users", async (req, res) => {
//   try {
//     const users = await User.find();

//     res.json(users);
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });



// app.post("/users", async (req, res) => {
//   try {
//     const user = await User.create(
//       req.body
//     );

//     res.status(201).json(user);
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });



// app.delete("/users/:id", async (req, res) => {
//   try {
//     await User.findByIdAndDelete(
//       req.params.id
//     );

//     res.json({
//       message: "User Deleted",
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });



// app.get("/products", async (req, res) => {
//   try {
//     const products =
//       await Product.find();

//     res.json(products);
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });

// app.post("/products", async (req, res) => {
//   try {
//     const product =
//       await Product.create(req.body);

//     res.status(201).json(product);
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });



// app.delete(
//   "/products/:id",
//   async (req, res) => {
//     try {
//       await Product.findByIdAndDelete(
//         req.params.id
//       );

//       res.json({
//         message: "Product Deleted",
//       });
//     } catch (error) {
//       res.status(500).json({
//         message: error.message,
//       });
//     }
//   }
// );



// app.get("/orders", async (req, res) => {
//   try {
//     const orders = await Order.find();

//     res.json(orders);
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });



// app.post("/orders", async (req, res) => {
//   try {
//     const order = await Order.create(
//       req.body
//     );

//     res.status(201).json(order);
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });



// app.delete("/orders/:id", async (req, res) => {
//   try {
//     await Order.findByIdAndDelete(
//       req.params.id
//     );

//     res.json({
//       message: "Order Deleted",
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// });




// import express from "express";
// import cors from "cors";
// import mongoose from "mongoose";

// const app=express();
// app.use(cors())
// app.use(express.json())
// async function startServer(){
//     await mongoose.connect("mongodb://localhost:27017/usersDB");
//     app.listen(5000,()=>console.log("Server started"))
// }
// startServer();
// const userSchema=mongoose.Schema({
//     email:String,
//     password:String
// })

// const userModel=mongoose.model("users",userSchema)
// app.post("/users",async (req,res)=>{
//     const users=await userModel.create(req.body)
//     res.json(users)
// })


// import express from "express";
// import cors from "cors";
// import mongoose from "mongoose";

// const app=express();
// app.use(cors())
// app.use(express.json())
// async function startServer(){
//     await mongoose.connect("mongodb://localhost:27017/ordersDB")
//     app.listen(5000,()=>{console.log("Server started")})
// }
// startServer()

// const orderSchema=mongoose.Schema({
// items:[{name:String,price:Number,quantity:Number}],
// orderValue:Number
// })

// const orderModel=mongoose.model("orders",orderSchema)

// app.get("/orders",async (req,res)=>{
//     const orders=await orderModel.find()
//     res.json(orders)
// })

// app.post("/orders", async (req, res) => {

//   const newItem = await orderModel.create(req.body);
//   res.json(newItem);
// });



// import express from "express";
// import cors from "cors";
// import mongoose from "mongoose";

// const app = express();

// app.use(cors());
// app.use(express.json());

// async function startServer() {
//   await mongoose.connect("mongodb://localhost:27017/todoDB");

//   app.listen(5000, () => {
//     console.log("Server Started");
//   });
// }

// startServer();

// const taskSchema = mongoose.Schema({
//   task: {
//     type: String,
//     required: true,
//   },
//   priority: {
//     type: String,
//     enum: ["High", "Medium", "Low"],
//     default: "Medium",
//   },
//   completed: {
//     type: Boolean,
//     default: false,
//   },
// });

// const Task = mongoose.model("Task", taskSchema);

// // Get all tasks
// app.get("/tasks", async (req, res) => {
//   const tasks = await Task.find();
//   res.json(tasks);
// });

// // Add task
// app.post("/tasks", async (req, res) => {
//   const newTask = await Task.create(req.body);
//   res.json(newTask);
// });

// // Delete task
// app.delete("/tasks/:id", async (req, res) => {
//   await Task.findByIdAndDelete(req.params.id);
//   res.json({ message: "Task Deleted" });
// });

// // Mark completed
// app.put("/tasks/:id", async (req, res) => {
//   const updatedTask = await Task.findByIdAndUpdate(
//     req.params.id,
//     {
//       completed: req.body.completed,
//     },
//     { new: true }
//   );

//   res.json(updatedTask);
// });


// import express from "express"
// import cors from "cors"
// import mongoose from "mongoose"

// const app=express()
// app.use(cors())
// app.use(express.json())

// async function startServer(){
// await mongoose.connect("mongodb://localhost:27017/userDB").then(()=>{
//     app.listen(5000,()=>console.log("serverStarted"))
// })
// }
// startServer()
// const userSchema=mongoose.Schema({
//     name:{type:String,required:true},
//     email:{type:String,required:true},
//     password:{type:String,required:true}
// })
// const userModel=mongoose.model("Users",userSchema)
// app.get("/users", async (req,res)=>{
//     const users=await userModel.find()
//     res.json(users)
// }
// )
// app.post("/users",async (req,res)=>{
//      await userModel.create(req.body)
//      res.json({message:"user added"})
//  })


// import express from "express"
// import cors from "cors"
// import mongoose from "mongoose"

// const app=express();
// app.use(cors())
// app.use(express.json());
// async function startServer(){
//     mongoose.connect("mongodb://localhost:27017/userDB").then(()=>{
//         app.listen(5000,()=>console.log("Server Started"))
//     })
// }
// startServer();

// const userSchema=mongoose.Schema({
//     email:{type:String,required:true},
//     password:{type:String,required:true}
// })

// const userModel=mongoose.model("Users",userSchema)

// app.get("/users", async (req,res)=>{
//     const users=await userModel.find()
//     res.json(users)
// }
// )

// app.post("/users",async (req,res)=>{
//     await userModel.create(req.body)
//     res.json({message:"user added"})
// })

// app.delete("/user/:id",async (req,res)=>{
//     const {id}=req.params
//     await userModel.findByIdAndDelete(id)
//     res.json({message:"user deleted"})
// })



// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// const app = express();
// app.use(cors());
// app.use(express.json());
// async function startServer() {
//   mongoose.connect("mongodb://localhost:27017/notesDB").then(() => {
//     app.listen(5000, () => console.log("Server Started"));
//   });
// }
// startServer();
// const noteSchema = new mongoose.Schema({
//   text: { type: String },
// });
// const noteModel = mongoose.model("Notes", noteSchema);
// app.get("/notes", async (req, res) => {
//   const notes = await noteModel.find();
//   res.json(notes);
// });
// app.post("/notes", async (req, res) => {
//   await noteModel.create(req.body);
//   res.json({ message: "Note added" });
// });
// app.delete("/notes/:id", async (req, res) => {
//   const { id } = req.params;
//   await noteModel.findByIdAndDelete(id);
//   res.json({ message: "Note deleted" });
// });


// import express from "express"
// import cors from "cors"
// import mongoose from "mongoose"

// const app=express() //getting an instance of express framework
// app.use(cors()) //only after calling this cors, the frontend will be able to use the api
// app.use(express.json()) //backend will be allowed to sent the data un jason format

// const productSchema=mongoose.Schema({
//     name:{type:String},
//     price:{type:Number}
// })
// const productModel= mongoose.model("products",productSchema)
// const startServer = async ()=>{
//     await mongoose.connect("mongodb://127.0.0.1:27017/placementTraining")
//     app.listen(5000,()=>console.log("server started")) //port no and the message to be printed so that we know the server started
// }

// startServer()

// // const products=[
// //     {id:1,name:"product 1",price:23},
// //     {id:2,name:"product 2",price:34},
// //     {id:3,name:"product 3",price:45},
// // ]

// app.get("/products",async (req,res)=>{
//     const products=await productModel.find()//get data from mongodb
//     res.json(products)
// })
// app.post("/products", async (req, res) => {
//   await productModel.create(req.body);
//   res.json({ message: "product added" });
// });
// app.delete("/products/:id", async (req, res) => {
//   const { id } = req.params;
//   await productModel.findByIdAndDelete(id);
//   res.json({ message: "product deleted" });
// });






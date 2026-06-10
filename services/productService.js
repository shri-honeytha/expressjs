import Product from "../models/productModel.js"

const getProducts=async()=>{
    return await Product.find();
}

const getProduct=async (productId)=>{
    return await Product.findOne({_id:productId})
}

const deleteProduct = async (productId)=>{
    return await Product.findByIdAndDelete(productId)
}

const createProduct=async (productData)=>{
    return await Product.create(productData)
}

const updateProduct=async (productId,productData)=>{
    return await Product.findByIdAndUpdate(productId,productData)
}

export {getProduct,getProducts,deleteProduct,createProduct,updateProduct}
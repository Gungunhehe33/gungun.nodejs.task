import express from 'express'
import dotenv from 'dotenv' 
import { CreateProduct, DeleteProduct, GetAllProducts, GetProductByID, UpdateProduct } from './controller/product_handler'

 dotenv.config()

 let app = express()
 app.use(express.json())

 let PORT = process.env.PORT || 8080
 console.log("PORT:", PORT)

 app.get('/',(req,res)=>{

    res.send("Task api")
 }
)
app.get("/products", GetAllProducts)
app.get("/product/:id:", GetProductByID)
app.post("/products", CreateProduct)
app.put("/product/:id", UpdateProduct)
app.delete("/product/:id", DeleteProduct)

app.listen(8090,()=>{
    console.log("Server has started listening on port 8080")
}
)

 
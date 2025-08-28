const express = require('express');
const router = express.Router();
const cors = require('cors');
const Product = require('../models/product-schema');
const authMiddleware = require('../middleware/auth-middleware');

router.use(cors());

router.get('/', async (req, res) => {
        try{
                const allProducts = await Product.find();
                res.status(200).send(allProducts);
        }catch(error){
                console.log(error);
                
                res.status(404).send({message: "Data not found"})
        }
});

router.post('/add-product', authMiddleware(['ceo']), async (req, res) => {
        try{
                // const { name, image, description, brand, category, price, rating } = req.body;
                // const newProduct = Product({name, image, description, brand, category, price, rating})
                const newProduct = Product.insertMany(req.body);
                //await newProduct.save();
                res.status(200).send({message: "Product added succesfully", data: newProduct});
        }catch(error){
                console.log(error);
                
                res.status(404).send({message: "Data not added"})
        }
});

router.delete('/delete-product/:id', authMiddleware(['ceo', 'merchant']), async (req, res) => {
        const {id} = req.params;
        try{
                const deletedProduct = await Product.findByIdAndDelete(id);
                console.log("Deleted!");
                res.status(403).send({message: "No content"});
        }catch(error) {
                console.log("Deletion Error");
                res.status(400).send({message: error})
                
        }
});


router.put('/update-products/:id', async (req, res) => {
        const {id} = req.params;
        try{
                const updatedProduct = await Product.findByIdAndUpdate(id, req.body);

                res.status(200).send({message: `Product ${id} has been updated`, data: updatedProduct});
        }catch(error){
                console.log(error);
                res.send({message: error}).
                
        }
})

module.exports = router;
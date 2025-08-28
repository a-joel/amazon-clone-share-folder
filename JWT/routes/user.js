//Using the package for develop a server
const express = require('express');
const router = express.Router();
const User = require('../models/user-schema');
const bcrypt =require('bcryptjs');
const jwt = require('jsonwebtoken'); 
const authMiddleware = require('../middleware/auth-middleware');
//Secret key
const jwt_secret_key = 'theycallmemaster';

//Here we are declaring the endpoints for accesing the datas
router.get('/users', authMiddleware(['ceo']), async (req, res) => {
        try{
                const users = await User.find();
                console.log("Users found");
                
                res.status(200).send({data: users});
        }catch(error){
                console.log("There is no users.", error);
                
                res.status(404).send({message: "Not users found here"});
        }
});

//This http post endpoin tused to add new user insidfe the webpage
router.post('/auth/register', async (req, res) => {
        try{
                const { name, email, role, password } = req.body;
                const emailDoublicate = await User.findOne({ email });

                // if(!name) {
                //         console.log("Name is not given");
                //         res.send({message: "Name is not given"}); 
                // }

                // if(!email){
                //         console.log("Email is not given");
                //         res.status(400).send({message: "Email is not given"});
                // }

                if(emailDoublicate){
                        console.log("Email already registered");
                        res.status(400).send({message: "Email already registered"});
                }


                //Hashing password
                const hashedpassword = await bcrypt.hash(password, 10);
                const newUser = new User({
                        name,
                        email,
                        role,
                        password: hashedpassword
                });

                await newUser.save();
                console.log(newUser);
                res.status(201).send({message: "You are now registered.", data: newUser});
                
        }catch(error){
                console.log(error);
                res.send(error);
                
        }
});

//Post http mehtod to login a user inside the webpage
router.post('/auth/login', async (req, res) => {
        const { email, password } = req.body;
        try{
                const user = await User.findOne({ email });

                if(!user){
                        console.log("User not found please register");
                       return res.send({message: "Please register you are not valid user"});
                        
                }

                const passwordMatch = await bcrypt.compare(password, user.password);
                
                if(!passwordMatch) {
                        console.log("Pass word error");
                        res.status(400).send({message: "password wrong"});
                }

                const token = jwt.sign(
                        {userId: user._id, name: user.name, role: user.role},
                        jwt_secret_key,
                        {expiresIn: '2h'}
                );

                console.log(token);
                
                res.status(200).send({message: "Login successfull", token})
        }catch(error){
                console.log("error found:", error);
                res.send({error: error});
                
        }
});

//Middle ware for deleting a data or user in the mongo db data base
router.delete('/users/delete/:id', async (req, res) => {
        try{
                const {id} = req.params;

        if(!id){
                console.log("Not a valid user");
                res.status(400).send({message: "Not a valid user"});
                
        }
        const deletedUser = await User.findByIdAndDelete(id);
        console.log("Deleted");
        res.status(204).send('<h1>No Content.</h1>')
        }catch(error){
                console.log(error);
                res.send(error)
                
        }
});

//Exporting the module for future use
module.exports = router;
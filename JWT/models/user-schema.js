//Importing the packages to use
const mongoose = require('mongoose');


//Creating a schema to store the data
const users = mongoose.Schema({
        name:{
                type: String,
                required: true
        },
        email:{
                type: String,
                required: true,
                unique: true
        },
        role: {
                type: String,
                enum: ["ceo", "merchant", "consumer"],
                default: "consumer"
        },
        password: {
                type: String,
                required: true
        }
},{timestamps: true});

//Exporting the model to use in the other end points and modules
module.exports = mongoose.model('User', users)
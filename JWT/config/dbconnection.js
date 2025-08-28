const mongoose = require('mongoose');

const dbConnection = async () => {
        try{
                const customer = await mongoose.connect('mongodb+srv://joel:jwtstudypurpose@customer.v1um6ih.mongodb.net/?retryWrites=true&w=majority&appName=customer');
                console.log("Data base connected succesfully!");
                
        }catch(error){
                console.log("Error occured:", error);
                
        }
}

module.exports = dbConnection;
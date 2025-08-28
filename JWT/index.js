//Package declaration goes here
const express = require('express');
const app = express();
const cors = require('cors');

// File import and export goes here
const dbConnection = require('./config/dbconnection');
const usersRouter = require('./routes/user');
const productRouter = require('./routes/products-route');

//Middlewares for using the file and packages that i have imported in the other folders
app.use(express.json());
app.use(usersRouter.use(cors));
app.use('/products', productRouter);
app.use(cors());

//Call the functionn that any of the  function is declared in other module files
dbConnection();

//The endpoints are declared here
app.get('/', (req, res) => {
        console.log("This is the root url.");
        res.send('<div><h1>Customers</h1><a href="/users">Get Users</a><br><a href="/auth/register">Register for new user(/auth/resgister)</a><br><a href="/auth/login">Login Here(/auth/login)</a><br><a href="/users/delete/:id">Delete account by id(/users/delete/:id)</a><br /><h1>Products</h1><br><a href="/products">Poroducts(/products)</a><br><a href="/products/add-product">New product</a><br></div>');
});
//Making the port to listen
app.listen(8080, () => {
        console.log("Port running http://localhost:8080");
        
});
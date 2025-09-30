const cors = require('cors');
const express = require('express');
const db = require('./Config/db.config')
const tt = require('./models/product.model')
const user = require('./models/user.model')
const cc = require('./models/cart.model')

const app= express();    

app.use(express.json());
app.use(cors());

db.sync({force:false})
  try{
     console.log('database syn succfull')
  }
  catch(error){
     console.log('error')
  }
  app.listen(8000,()=>
    console.log("server running a port number 8000")
)

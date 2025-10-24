const express= require('express');
const app=new express();
const cors=require('cors')
require('dotenv').config();
require('./db/connection.js');
const blogroute=require('./routes/blogRoutes.js');
const userRoute=require('./routes/userRoutes.js');
const PORT=process.env.PORT;
app.use(cors());
app.use('/blog',blogroute);
app.use('/user',userRoute);
app.listen(PORT,()=>{
    console.log(`Server is running on PORT number ${PORT}`)
})
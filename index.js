const express = require('express');
const app = express();
require('dotenv').config()
const PORT = process.env.PORT;
app.use(express.json());
const {authMiddleware} = require('./middleware/auth.middleware');
const userRoutes = require('./routes/user.routes');
const urlRoutes = require('./routes/url.routes');


app.use(authMiddleware);
app.use('/url',urlRoutes);
app.use('/user',userRoutes);
app.listen(PORT ,()=>{
    console.log(`Server is running on PORT ${PORT}`)
})
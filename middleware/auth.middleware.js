const jwt = require('jsonwebtoken');
require('dotenv').config();
function authMiddleware(req,res,next){
    const header = req.headers['authorization'];
    if(!header){
        return next();
    }
    if(!header.startsWith('Bearer')){
        return res.status(401).json({message:"Invalid header format"});
    }
    const token = header.split(' ')[1];
    try{
        const payload = jwt.verify(token,process.env.JWT_SECRETE_KEY);
        req.user = payload;
        return next();
    }catch(err){
        return res.status(401).json({message:"Invalid token"});
    }
}
module.exports = {authMiddleware}
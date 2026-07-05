const jwt = require('jsonwebtoken');
require('dotenv').config();
const {jwtPayloadSchema} = require('../validation/jwtpayloadvalidation');


async function generateToken(payload){
    const validation = await jwtPayloadSchema.safeParseAsync(payload);
    if (!validation.success) {
         console.log(validation.error.format()); // or validation.error.issues
    throw new Error("Invalid payload for JWT");
    }
    const token = jwt.sign(validation.data,process.env.JWT_SECRETE_KEY);
    return token;
}
module.exports = {generateToken};
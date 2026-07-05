const {randomBytes,createHmac} = require('crypto');

function hashPassword(password,salt = undefined){
    if (!salt) {
        salt = randomBytes(256).toString('hex');
    }
    const hashedPassword = createHmac('sha256',salt).update(password).digest('hex');
    return {salt,hashedPassword};
}
module.exports = {hashPassword};
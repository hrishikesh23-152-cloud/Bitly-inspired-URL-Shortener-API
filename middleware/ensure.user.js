

function ensureUser(req,res,next){
    const userId = req.user?.id;
    if(!userId){
        return res.status(401).json({message:"Unauthorized"});
    }
    next();
}
module.exports = {ensureUser}
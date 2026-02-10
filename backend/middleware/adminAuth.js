import jwt from 'jsonwebtoken'

const adminAuth = async (req,res,next) => {
    try {
        
        const {token} = req.headers

        // console.log("token in admin auth", token)
        // console.log("token in admin auth present", !token)
        if(!token) {
            return res.json({success:false,message:"Not Authorized. Login Again"})
        }
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);

        // console.log("Decode token in admin auth", token_decode)
        // console.log("Decode token with .env", process.env.ADMIN_USER + process.env.ADMIN_PASSWORD)
        
        if(token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
            return res.json({success:false,message:"Not Authorized. Login Again"})

        }
        console.log("admin auth complteed")
        next()

    } catch (error) {
        console.log(error)
        res.json({success: false, message: error.message})
    }
}

export default adminAuth
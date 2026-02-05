// Valid tokens list (you can use database in real application)
const validTokens = ['bearer123', 'token456', 'mytoken789'];

export const checkAuth=(req,res,next)=>{
    try{
        const token = req.headers.authorization;
        
        if(!token){
            return res.status(401).json({
                success:false,
                message:'Token is required in headers (Authorization header)'
            });
        }
        
        // Check if token is in valid tokens list
        if(validTokens.includes(token)){
            console.log('Authenticated successfully with token:', token);
            next();
        }else{
            return res.status(401).json({
                success:false,
                message:'Invalid token'
            });
        }
    }catch(error){
        res.status(401).json({
            success:false,
            message:'Authentication error'
        });
    }       
};

export const validateUserId=(req,res,next)=>{
    const {id}=req.params;
    if(!id ){
        return res.status(400).json({
            success:false,
            message:'Invalid user ID'
        });
    }
    next();
};

// export const validateUser=(req,res,next)=>{
//     const {name,email}=req.body;
//     if(!name || !email){
//         return res.status(400).json({
//             success:false,
//             message:'Name and email are required'
//         });
//     }
//     next();
// };  


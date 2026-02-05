export const validateCreateuserDTO=(req,res,next)=>{
    console.log('Validating user DTO for creation');
    const {name,email}=req.body;

    if(!name || !email){
        return res.status(400).json({
            success:false,
            message:'Name and email are required'
        });
    }
    next();
};              
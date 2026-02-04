import {users} from '../data/users.js';

export const createUser=(req,res)=>{
    try{
        const {name, email}=req.body;
        if(!name || !email){
            return res.status(400).json({
                sucess:false,
                message:'Name and email are required'});
        }
        const newUser={
            id:Date.now().toString(),
            name,
            email
        };
        
        users.push(newUser);
        
        res.status(201).json({  
            success:true,
            message:'User created successfully',
            data:newUser
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:'Internal Server Error'
        });
    }
};

export const getUsers=(req,res)=>{
    try{
        res.status(200).json({
            success:true,
            data:users
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:'Internal Server Error'
        });
    }
};      

export const getUserById=(req,res)=>{
    try{
        const user=users.find(u=>u.id===req.params.id);
        if(!user){
            return res.status(404).json({
                success:false,
                message:'User not found'
            });
        }
        res.status(200).json({
            success:true,
            data:user
        });                                                                                         
    }catch(error){
        res.status(500).json({
            success:false,
            message:'Internal Server Error'
        });
    }
};  



export const updateUser=(req,res)=>{
    try{
        const user=users.find(u=>u.id===req.params.id);
        if(!user){
            return res.status(404).json({
                success:false,
                message:'User not found'
            });
        }
        const {name,email}=req.body;
        if(name) user.name=name;
        if(email) user.email=email;
        
        res.status(200).json({
            success:true,
            message:'User updated successfully',
            data:user
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:'Internal Server Error'
        });
    }
};

export const deleteUser=(req,res)=>{
    try{
        const userIndex=users.findIndex(u=>u.id===req.params.id);
        if(userIndex===-1){
            return res.status(404).json({
                success:false,
                message:'User not found'
            });
        }
        users.splice(userIndex,1);
        
        res.status(200).json({
            success:true,
            message:'User deleted successfully'
        });
    }       
    catch(error){
        res.status(500).json({
            success:false,
            message:'Internal Server Error'
        });
    }
};
    

    


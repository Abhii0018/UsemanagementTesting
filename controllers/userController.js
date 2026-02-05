import {users} from '../data/users.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const usersFilePath = path.join(__dirname, '../data/users.js');

// Function to save users to file
const saveUsersToFile = () => {
    try {
        const usersData = `export const users=${JSON.stringify(users, null, 4)};`;
        fs.writeFileSync(usersFilePath, usersData);
    } catch (error) {
        console.error('Error saving users to file:', error);
    }
};

export const createUser=(req,res)=>{
    try{
        const newUser={
            id:Date.now().toString(),
            ...req.body
        };
        
        users.push(newUser);
        saveUsersToFile();
        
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
        
        saveUsersToFile();
        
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
        saveUsersToFile();
        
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


// Functions using req.body.id instead of req.params.id

export const getUserByIdFromBody=(req,res)=>{
    try{
        const {id}=req.body;
        if(!id){
            return res.status(400).json({
                success:false,
                message:'ID is required in body'
            });
        }
        const user=users.find(u=>u.id===id);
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

export const updateUserFromBody=(req,res)=>{
    try{
        const {id, name, email}=req.body;
        if(!id){
            return res.status(400).json({
                success:false,
                message:'ID is required in body'
            });
        }
        const user=users.find(u=>u.id===id);
        if(!user){
            return res.status(404).json({
                success:false,
                message:'User not found'
            });
        }
        if(name) user.name=name;
        if(email) user.email=email;
        
        saveUsersToFile();
        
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

export const deleteUserFromBody=(req,res)=>{
    try{
        const {id}=req.body;
        if(!id){
            return res.status(400).json({
                success:false,
                message:'ID is required in body'
            });
        }
        const userIndex=users.findIndex(u=>u.id===id);
        if(userIndex===-1){
            return res.status(404).json({
                success:false,
                message:'User not found'
            });
        }
        users.splice(userIndex,1);
        saveUsersToFile();
        
        res.status(200).json({
            success:true,
            message:'User deleted successfully'
        });
    }catch(error){
        res.status(500).json({
            success:false,
            message:'Internal Server Error'
        });
    }
};

    

    


const User = require('../models/userModel')
const bcryptjs = require('bcryptjs')
const jwt = require('jsonwebtoken')
require('dotenv').config()


const register = async (req,res)=>{
    console.log(req.body,"=========")
    let {name,email, password,contactNumber} = req.body

    try {
        if (!req.file) {
            return res.status(400).send({success: false,msg: "Please upload image",});
        }
        const existingUser =await User.findOne({where:{email:email}})

        if(existingUser){
            return res.status(401).send({msg:"User already exist",success:false})
        }
        const salt =await bcryptjs.genSaltSync(8)
        console.log(salt,"Salt")
        password =await bcryptjs.hashSync(password, salt)
        console.log(password,"HashPassword")

        let imgPath = `/uploads/users/${req.file.filename}`;

        const newUser = await User.create({name,email,password,contactNumber, imgPath})
        res.status(201).send({msg:"Successfully Registered",success:true})
        
    } catch (error) {
        res.status(500).send({msg:"Server error", success:false})
    }
}

// let existingUser
const login = async (req, res) => {
    const { email, password } = req.body

    try {
        const existingUser = await User.findOne({ where: { email: email } })
        console.log(existingUser)
        if (!existingUser) {
            return res.status(401).send({ msg: "User does not exist", success: false })
        }

        isPassCorrect = await bcryptjs.compare(password, existingUser.password)

        if (!isPassCorrect) {
            return res.status(401).send({ msg: "Invalid credentials", success: false })
        }
        const id = existingUser.id
        const role = existingUser.role
        const token = jwt.sign({id:id,role:role}, process.env.SECRET_KEY, {expiresIn:"2h"})
        res.status(200).send({ msg: "Logged in succesfully", success: true, token:token})

    } catch (error) {
          console.log(error);
        res.status(500).send({ msg: "Server error", success: false })
    }
}

const getUserInfo = async(req, res) => {
    try {
        console.log("**********", req.user)
        const loggedUser = await User.findByPk(req.user.id,{
            attributes:{exclude:["password", "createdAt", "updatedAt"]}
        })
        console.log(loggedUser)
        if(loggedUser.imgPath){
        imgPath = 'http://localhost:5004'+loggedUser.imgPath
        }

        userData = {...loggedUser,imgPath,}

        console.log(loggedUser, "after img path change")
        res.status(200).send({ loggedUser:loggedUser, success:true })

    } catch (error) {
        res.status(500).send({ msg: "Server error", success: false })
    }
}
async function getAllUsers(req, res) {
    try {
        const users = await User.findAll();

        res.status(200).send({
            success: true,
            users
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            msg: "Server Error"
        });
    }
}

async function totalNumberOfUsers(req, res) {
    try {
        const totalUsers = await User.count();

        res.status(200).send({success: true,totalUsers});
    } catch (error) {
        console.log(error);
       res.status(500).send({success: false,msg: "Server Error"});
    }
}

async function changePassword(req, res) {
    try {
        const { id } = req.params;
        const { oldPassword, newPassword } = req.body;

        const user = await User.findByPk(id);

        if (!user) {return res.status(404).send({success: false,msg: "User not found"});}

        const isMatch = await bcryptjs.compare(oldPassword,user.password);

        if (!isMatch) {
            return res.status(400).send({success: false,msg: "Old password is incorrect"});}

        const hashedPassword = await bcryptjs.hash(newPassword, 10);

        await user.update({password: hashedPassword });

        res.status(200).send({success: true,msg: "Password changed successfully"});

    } catch (error) {
        console.log(error);res.status(500).send({success: false,msg: "Server Error"});}
}

async function deleteUser(req, res) {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).send({
                success: false,
                msg: "User not found"
            });
        }

        await user.destroy();

        res.status(200).send({
            success: true,
            msg: "User deleted successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).send({
            success: false,
            msg: "Server Error"
        });
    }
}

async function updateUser(req, res) {
    try {
        const { id } = req.params;

        const { name, email, contactNumber, role } = req.body;

        const user = await User.findByPk(id);

        if (!user) {
            return res.status(404).send({
                success: false,
                msg: "User not found"
            });
        }

        await user.update({
            name,
            email,
            contactNumber,
            role
        });

        res.status(200).send({
            success: true,
            msg: "User updated successfully",
            user
        });

    } catch (error) {
        console.log(error);

        res.status(500).send({
            success: false,
            msg: "Server Error"
        });
    }
}

async function updateProfile(req, res) {
    try {
        const { name, email, contactNumber } = req.body;

        const user = await User.findByPk(req.user.id);

        if (!user) {
            return res.status(404).send({
                success: false,
                msg: "User not found",
            });
        }

        await user.update({
            name,
            email,
            contactNumber,
        });

        res.status(200).send({
            success: true,
            msg: "Profile updated successfully",
            user,
        });
    } catch (error) {
        console.log(error);

        res.status(500).send({
            success: false,
            msg: "Server Error",
        });
    }
}

module.exports = {
    register,
    login,
    getUserInfo,
    getAllUsers,
    totalNumberOfUsers,
    changePassword,
    deleteUser,
    updateUser,
    updateProfile

}
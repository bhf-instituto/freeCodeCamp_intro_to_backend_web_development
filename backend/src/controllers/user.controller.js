import mongoose from 'mongoose';
import { User } from '../models/user.model.js';

const registerUser = async (req, res) => {
    try {

        // creo tres variables y les doy el valor de lo que viene en la request
        // desestructuro el req.body a { user, email, pass} tecnicamente
        const { username, email, password } = req.body;

        // verificación

        if (!username, !email, !password) {
            return res.status(400).json({ message: "todos los campos son necesarios" })
        }

        const existing = await User.findOne({ email: email })
        if (existing) {
            return res.status(400).json({ message: "ese usuario ya existe" })
        }

        // crear usuario 
        const user = await User.create({
            username,
            email,
            password,
            logedIn: false
        });

        res.status(201).json({
            message: "Usuario registrado",
            user: { id: user.id, email: user.email, username: user.username }
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "internal server error register"})
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // verificando si el usuario existe
        const user = await User.findOne({ email: email });
        if (!user) {
            return res.status(400).json({ message: "User not found" })
        }

        // verificando el password

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" })
        }

        res.status(200).json({ 
            message: "User logged in",
            user:{
                id: user._id,
                email: user.email,
                username: user.username,
                createdAt: user.createdAt
            }
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error login"
        })
    }
}

const logoutUser = async (req, res) => {
    try {
        const { email } = req.body;

        const user = await User.findOne({email: email});

        if(!user){
            return res.status(404).json({
                message: "Usuario inválido"
            })
        }

        res.status(200).json({
            message: "Logout succesfull"
        })

    } catch (error) {
        res. status(500).json({
            message: "Internal server error logout"
        })
    }
}

// const deleteUser = async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         if()
//     } catch (error) {
//         res.status(500).json({
//             message: "internal server error"
//         })
//     }
// }

export { registerUser, loginUser, logoutUser };
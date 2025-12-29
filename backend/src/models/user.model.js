import mongoose, { Schema } from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            minLenght: 1,
            maxLenght: 30
        },

        password: {
            type: String,
            required: true,
            minLenght: 6,
            maxLenght: 32
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            minLenght: 6,
            maxLenght: 32
            // aparentemente se le puede dar formato email
        }
    },
    {
        timestamps: true
    }
);

// antes de guardar una contraseña tenemos que hashearla 
// esto es un middleware, un hook. GOD
userSchema.pre("save", async function (next) {
    // si no esta siendo modificado o creado, no ser hasheará devuelta.
    // salimos con return next();
    if(!this.isModified("password")) return next;


    this.password = await bcrypt.hash(this.password, 10);
    next;
})

// compara passwords
userSchema.methods.comparePassword = async function (password){
    return await bcrypt.compare(password, this.password)
}


export const User = mongoose.model("User", userSchema)

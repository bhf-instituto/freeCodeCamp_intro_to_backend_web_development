import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect
            (process.env.MONGODB_URI);
        console.log("\nConexión exitosa con MONGODB!")
        console.log(`Address: ${connectionInstance.connection.host}`)
    } catch (error) {
        console.log("error: MONGODB conection falló");
        process.exit(1);
    }
}

export default connectDB;
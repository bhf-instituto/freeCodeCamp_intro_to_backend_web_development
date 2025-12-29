import express from 'express';

const app = express();

// parsea la request 
app.use(express.json());

// app.use('/', (req, res) => {res.send("hola loco")})
// routes import
import userRouter from './routes/user.route.js'

// routes declaration
app.use('/api/v1/users', userRouter)


export default app;
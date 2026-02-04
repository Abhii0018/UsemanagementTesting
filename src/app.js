import http from 'http';
import express from 'express';
import userRouter from '../routes/userRouter.js';

const app = express();

app.use(express.json());
app.use(userRouter);


app.get('/', (req, res) => {
    res.send('User Management Service is up and running!');
}); 

export default app;
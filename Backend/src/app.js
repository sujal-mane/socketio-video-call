import express from 'express';
import { createServer } from "node:http";
import { Server } from "socket.io";
import mongoose from 'mongoose';
import cors from 'cors';

 
import {connectToSocket} from './controller/socketmanager.js'
import userRoute from './route/usersrout.js';

const app=express();
const server=createServer(app);
const io =connectToSocket(server);
app.use(cors());
app.use(express.json({limit:'40kb'}));
app.use(express.urlencoded({extended:true,limit:'40kb'}));
app.use('/api/v1/users', userRoute);

 app.set("port",process.env.PORT || 3000);

app.get('/home',(req,res)=>{
    res.send('hello world');
});
const start =async()=>{
    const dp= await mongoose.connect("mongodb+srv://sujalmane97_db_user:3vU0ObhHc7ZLnHCc@cluster0.1uqmf67.mongodb.net/?appName=Cluster0")
    console.log(`mongo connect DB host : ${dp.connection.host}`);
server.listen(app.get("port"),()=>{
    console.log('server is running on port ' );
}   );

}
start();




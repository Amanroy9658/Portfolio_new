import express, type{express} from "express";
import cors from "cors";
import helmet from "helmet";

const app: Express =express();

app.use(helmet());

app.use(
    cors({
        origin:"https://localhost:5173",
    })
);

//parse incoming json request 
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get("/api/health",(req,res)=>{
res.status(200).json({
    success:true,
    message:"API RUNNING",
    timestamp:new Date().toISOString(),
});

});

export default app;

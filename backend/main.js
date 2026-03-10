import express from "express"
import cors from "cors"
import authRouter from "./routes/auth.js"
import reportsRouter from "./routes/reports.js"

const app = express()
app.use(express.json())
app.use(cors())

app.use("/auth",authRouter)
app.use("/reports",reportsRouter)




app.listen(3000,()=>{
    console.log("server running http://127.0.0.1:3000");
})
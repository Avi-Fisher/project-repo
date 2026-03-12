import express from "express"
import checkLogin from "../middleware/loginToken.js"

const router = express.Router()
router.use(checkLogin)

router.get("/",(req,res)=>{
    try{
        
    }catch(err){
        console.error(err.message)
    }
})

router.get("/:id",(req,res)=>{
    try{
        
    }catch(err){
        console.error(err.message)
    }
})

router.post("/",(req,res)=>{
    try{

    }catch(err){
        console.error(err.message)
    }
})

router.post("/csv",(req,res)=>{
    try{

    }catch(err){
        console.error(err.message)
    }
})









export default router
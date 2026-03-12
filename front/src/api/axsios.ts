import axios from "axios"

export async function axsiosLogIn(agentCode:string,password:string){
    try{
        const res =await axios.post("http://127.0.0.1:3000/auth/login",{
        agentCode:agentCode,
        password:password
        })
        return res.data
    }catch(err){
           return false
    }   
}


import jwt from "jsonwebtoken"
import "dotenv/config"

export function createToken(role,agentCode){
    const token = jwt.sign(
        {agentCode:agentCode,role:role},
        process.env.SECRET_KEY_FOR_JWT,
        {expiresIn:"1h"}
    )
    return token
}

export function checkToken(token){
    try{
        const isConnect = jwt.verify(token, process.env.SECRET_KEY_FOR_JWT)
        return isConnect
    }catch{
        return false
    }
}

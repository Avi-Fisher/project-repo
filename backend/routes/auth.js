import express from "express"
import { createToken } from "../utils/token.js"
import { checkUserPassword, findAgentByAgentCode } from "../utils/findAgent.js"
import checkLogin from "../middleware/loginToken.js"


const router = express.Router()

router.post("/login", async (req, res) => {
    try {
        const { agentCode, password } = req.body
        if (!agentCode || !password) {
            res.status(400).json({ error: "some ditels is miste" })
        } 
        const agent = await checkUserPassword(agentCode, password)
        
        if (!agent) {
            res.status(401).json({ error: "one of informtion is wrong" })
        } else {
            const token = createToken(agent.role,agent.agentCode)
            res.status(200).json({ token: token, user: { id: agent.id, agentCode: agent.agentCode, fullName: agent.fullName, role: agent.role } })
        }
    } catch(error){
        console.error(error.message)
    }
})

router.get("/me",checkLogin, (req, res) => {
    try {
        const {id,agentCode,fullName,role} = findAgentByAgentCode(req.headers.agentCode) 

        res.status(200).json({user:{id,agentCode,fullName,role}})
    } catch(error){
        console.error(error.message)
    }
})


export default router
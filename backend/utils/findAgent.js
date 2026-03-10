import { cehckHash } from "./bcrypt.js";
import { readCsvFile } from "./files.js";

export async function checkUserPassword(agentCode, password) {
    const agent = findAgentByAgentCode(agentCode)
    if (!agent || !await cehckHash(password, agent.passwordHash)) {
        return false
    }
    return agent
}


export function findAgentByAgentCode(agentCode) {
    const agents = readCsvFile()
    const agent = agents.find((e) => e.agentCode == agentCode)
    if(agent){
        return agent
    }
    return false
}
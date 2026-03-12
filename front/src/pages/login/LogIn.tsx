import { useState } from "react"
import { axsiosLogIn } from "../../api/axsios"
import { useNavigate } from "react-router-dom"

function LogIn() {
  const nav = useNavigate()

    const [agentcode,setAgentCode] = useState("")
    const [password,setPassword] = useState("")

    const sentLogIn = async ()=>{
      const res = await axsiosLogIn(agentcode,password)
      if(res){
        nav("/login/agent")
      }else{
        return <><p>Error</p></>
      }
    }


  return (
    <div className="con-login">
        <input type="text" onChange={(c)=>setAgentCode(c.target.value)} placeholder="Enter Agent Code"/>
        <input type="text" onChange={(c)=>setPassword(c.target.value)} placeholder="Enter Password"/>
        <button onClick={sentLogIn} >Send</button>
    </div>
  )
}

export default LogIn
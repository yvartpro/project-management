import { logout } from "./Auth"
import { useNavigate } from "react"

export const Home = () => {

  const navigate = useNavigate()
  const logoutUser = ()=>{
    logout()
    navigate("/login")
  }
  return <div>
           <p>Bonjour Yves</p>
           <button onClick={logoutUser}>Exit</button>
          </div>

}

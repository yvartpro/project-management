import Manage from "./pages/Manage"
import Auth from "./pages/Auth"
import { isAuthenticated, getCurrentUser } from "./auth"

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
 
const App = () => {
  return (
  <>
  <Router>
    <Routes>
      <Route path="/" element={<Manage/>}/>
      <Route path="/auth" element={<Auth/>}/>
    </Routes>
  </Router>
  </>
  )
}
export default App

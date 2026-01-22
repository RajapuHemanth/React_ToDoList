
import { Route, Routes } from "react-router-dom"
import Login from "./components/login"
import Register from "./components/Register"
import Home from "./components/Home"
import Completed from "./components/Completed"
import Pending from "./components/Pending"
import ProtectedRoutes from "./components/ProtectedRoutes"
import Update from "./components/Update"
function App() {
  return (
    <>
      <Routes>
        <Route path="/Register" element={<Register/>}></Route>
        <Route path="/Login" element={<Login/>}></Route>

        <Route path="/" element={<ProtectedRoutes><Home/></ProtectedRoutes>}></Route>
        <Route path="/Completed" element={<ProtectedRoutes><Completed/></ProtectedRoutes>}></Route>
        <Route path="/Pending" element={<ProtectedRoutes><Pending/></ProtectedRoutes>}></Route>
        <Route path="/update/:id" element={<ProtectedRoutes><Update/></ProtectedRoutes>}></Route>
      </Routes>
    </>
  )
}

export default App

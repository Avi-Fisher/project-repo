
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/navbar/Navbar'
import LogIn from './pages/login/LogIn'
import Home from './pages/home/Home'
import Agent from './pages/agent/Agent'


function App() {
  

  return (
    <>

      <BrowserRouter>
          <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/login' element={<LogIn/>}></Route>
          <Route path='/login/agent' element={<Agent/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

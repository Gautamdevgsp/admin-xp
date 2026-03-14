// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import Dashboard from "./components/pages/Dashboard";
import Doctor from "./components/pages/Doctor";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Sidebar from "./components/layouts/Sidebar";
import DoctorSchedule from "./components/pages/Schedule"
function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
     <div >
        <Sidebar/>

        <div className="content1">
     
     <Routes>

      <Route path="/" element={<Dashboard/>}> </Route>
      <Route path="/doctor" element={<Doctor/>}> </Route>
      <Route path="/doctor-schedule/:doctorId" element={<DoctorSchedule />} ></Route>

     </Routes>
     </div>
     </div>
     </BrowserRouter>
    </>
  )
}

export default App

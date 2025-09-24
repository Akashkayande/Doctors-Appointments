import React, { useContext } from 'react'
import Login from './pages/Login'
import {ToastContainer,toast} from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AdminContext } from './context/AdminContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Admin/Dashboard';
import AllAppointments from './pages/Admin/AllAppointments';
import AddDoctor from './pages/Admin/AddDoctor';
import DoctorsList from './pages/Admin/DoctorsList';
import { DoctorContext } from './context/DoctorContext';
import DoctorDashboard from './pages/Doctor/DoctorDashboard';
import DoctorAppointments from './pages/Doctor/DoctorAppointments';
import DoctorProfile from './pages/Doctor/DoctorProfile';
import SpecificDoctor from './pages/Admin/SpecificDoctor';
const App = () => {
  const {aToken} = useContext(AdminContext)
  const {dToken} = useContext(DoctorContext)

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
      />

      {aToken || dToken ? (
        <div className='bg-[#f8f9fd]'>
          <Navbar/>
          <div className='flex items-start'>
            <Sidebar/>
            <Routes>
              <Route path='/' element={<></>}/>
              <Route path='/admin-dashboard' element={<Dashboard/>}/>
              <Route path='/all-appointments' element={<AllAppointments/>}/>
              <Route path='/add-doctor' element={<AddDoctor/>}/>
              <Route path='/doctor-list' element={<DoctorsList/>}/>
              <Route path='/doctor/:docId' element={<SpecificDoctor/>}/>


              <Route path='/doctor-dashboard' element={<DoctorDashboard/>}/>
              <Route path='/doctor-appointments' element={<DoctorAppointments/>}/>
              <Route path='/doctor-profile' element={<DoctorProfile/>}/>
            </Routes>
          </div>
        </div>
      ) : (
        <Login/>
      )}
    </>
  )
}


export default App
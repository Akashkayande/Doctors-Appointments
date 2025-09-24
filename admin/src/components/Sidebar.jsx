import React, { useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { DoctorContext } from '../context/DoctorContext'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets_admin/assets'

const Sidebar = () => {
  const { aToken } = useContext(AdminContext)
  const { dToken } = useContext(DoctorContext)

  const links = aToken
    ? [
        { to: '/admin-dashboard', label: 'Dashboard', icon: assets.home_icon },
        { to: '/add-doctor', label: 'Add Doctor', icon: assets.add_icon },
        { to: '/all-appointments', label: 'Appointments', icon: assets.appointment_icon },
        { to: '/doctor-list', label: 'Doctors List', icon: assets.people_icon },
      ]
    : [
        { to: '/doctor-dashboard', label: 'Dashboard', icon: assets.home_icon },
        { to: '/doctor-appointments', label: 'Appointments', icon: assets.appointment_icon },
        { to: '/doctor-profile', label: 'Profile', icon: assets.people_icon },
      ]

  return (
    <div className="min-h-screen bg-white border-r w-20 sm:w-72 flex flex-col">
      <ul className="mt-5 text-[#515151] flex flex-col gap-2 sm:gap-0">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1 sm:gap-3 py-4 px-2 sm:px-9 cursor-pointer ${
                isActive ? 'bg-[#f2f3ff] border-r-4 border-[#5f6fff]' : ''
              }`
            }
          >
            <img className="w-8 h-8 sm:w-6 sm:h-6" src={link.icon} alt={link.label} />
            <p className="text-xs sm:text-base">{link.label}</p>
          </NavLink>
        ))}
      </ul>
    </div>
  )
}

export default Sidebar


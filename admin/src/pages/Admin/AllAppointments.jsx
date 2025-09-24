 
import React, { useContext, useEffect,useState } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets_admin/assets'

const AllAppointments = () => {
  const { aToken, appointments = [], getAllAppointments, cancelAppointment } = useContext(AdminContext)
  const { calculateAge, slotDateFormat, currency } = useContext(AppContext)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!aToken) return; // wait until token is ready

      setLoading(true)
      try {
        await getAllAppointments()
      } catch (err) {
        console.error("Error fetching appointments:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchAppointments()
  }, [aToken]) 


  const list = Array.isArray(appointments) ? [...appointments].reverse() : []


  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium'>All Appointments</p>
      <div className='bg-white border rounded text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll'>
        <div className='hidden sm:grid grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] grid-flow-col py-3 px-6 border-b'>
          <p>#</p>
          <p>patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor</p>
          <p>Fees</p>
          <p>Actions</p>
        </div>

        {loading && (
          <div className="flex items-center justify-center h-40">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-blue-500"></div>
            <p className="ml-3 text-gray-500 font-medium">Loading Appointments...</p>
          </div>
        )}

        {/* No appointments */}
        {!loading && list.length === 0 && (
          <div className="flex items-center justify-center h-40">
            <p className="text-gray-500 font-medium">No Appointments Found</p>
          </div>
        )}

        {!loading && list.length > 0 && list.map((item, index) => (
          <div
            className='flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50'
            key={item._id || index}
          >

            <p className='max-sm:hidden'>{index + 1}</p>

            <div className='flex items-center gap-2'>
              <img className='w-8 h-8 rounded-full object-cover' src={item.userData?.image} alt='' />
              <p>{item.userData?.name}</p>
            </div>

            <p className='max-sm:hidden'>{calculateAge(item.userData?.dob)}</p>

            <p>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>

            <div className='flex items-center gap-2'>
              <img className='w-8 rounded-full bg-gray-200' src={item.docData?.image} alt='' />
              <p>{item.docData?.name}</p>
            </div>

            <p>{currency}{item.amount}</p>

            {
              item.cancelled && !item.payment
                ? <p className='text-gray-600 text-xs font-medium'>Cancelled</p>
                : !item.cancelled && item.payment
                  ? <p className='text-green-500 text-xs font-medium'>Paid</p>
                  : item.isCompleted
                    ? <p className='text-green-500 text-xs font-medium'>Completed</p>
                    : <img onClick={() => cancelAppointment(item._id)} className='w-10 cursor-pointer' src={assets.cancel_icon} alt="" />
            }
          </div>
        ))}
      </div>
    </div>
  )
}

export default AllAppointments

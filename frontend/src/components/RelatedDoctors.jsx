
import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom';

const RelatedDoctors = ({ speciality, docId }) => {
  const { doctors } = useContext(AppContext)
  const [relDoc, setRelDocs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      const doctorsData = doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId)
      setRelDocs(doctorsData);
    }
  }, [doctors, speciality, docId])

  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
      <h1 className='text-3xl font-medium'>Related Doctors to Book</h1>
      <p className='sm:w-1/3 text-center text-gray-600'>
        Simply browse through our extensive list of trusted doctors.
      </p>

      {relDoc.length > 0 ? (
        <>
          {/* Doctors Grid */}
          <div className='w-full grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
            {relDoc.slice(0, 5).map((item, index) => (
              <div
                key={index}
                onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }}
                className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500'
              >
                <img className='bg-blue-50 w-full h-48 object-cover' src={item.image} alt={item.name} />
                <div className='p-4'>
                  <div className={`flex items-center gap-2 text-sm ${item.available ? 'text-green-500' : 'text-gray-500'}`}>
                    <p className={`w-2 h-2 ${item.available ? 'bg-green-500' : 'bg-gray-500'} rounded-full`}></p>
                    <p>{item.available ? "Available" : "Not Available"}</p>
                  </div>
                  <p className='text-gray-900 text-lg font-medium mt-1'>{item.name}</p>
                  <p className='text-gray-600 text-sm'>{item.speciality}</p>
                </div>
              </div>
            ))}
          </div>

          {/* More Button */}
          <button
            onClick={() => { navigate("/doctors"); scrollTo(0, 0) }}
            className='bg-blue-50 text-gray-600 cursor-pointer px-12 py-3 rounded-full mt-10 hover:bg-blue-100 transition'
          >
            more
          </button>
        </>
      ) : (
        // ✅ Empty state design
        <div className="flex flex-col items-center justify-center border border-gray-200 rounded-xl bg-gray-50 p-8 mt-6 shadow-sm w-full sm:w-2/3 lg:w-1/2">
          <div className="w-16 h-16 flex items-center justify-center bg-blue-100 rounded-full mb-4">
            <span className="text-2xl text-blue-600">👨‍⚕️</span>
          </div>
          <h2 className="text-lg font-semibold text-gray-800">No Related Doctors Found</h2>
          <p className="text-gray-500 text-sm mt-2 text-center">
            We couldn’t find any doctors with the same speciality. <br />
            Please explore other categories to book your appointment.
          </p>
          <button
            onClick={() => { navigate("/doctors"); scrollTo(0, 0) }}
            className="mt-5 px-6 py-2 bg-blue-500 text-white rounded-full cursor-pointer hover:bg-blue-600 transition"
          >
            Browse All Doctors
          </button>
        </div>
      )}
    </div>
  )
}

export default RelatedDoctors

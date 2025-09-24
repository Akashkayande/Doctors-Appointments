import React from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets_frontend/assets';

const Careers = () => {
  const navigate = useNavigate();

  // Doctor/Healthcare-specific job openings
  const jobOpenings = [
    { title: 'General Physician', location: 'Washington, USA', type: 'Full-time' },
    { title: 'Gynecologist', location: 'Washington, USA', type: 'Full-time' },
    { title: 'Dermatologist', location: 'Remote / Clinic', type: 'Part-time' },
    { title: 'Pediatrician', location: 'Washington, USA', type: 'Full-time' },
    { title: 'Medical Assistant', location: 'Washington, USA', type: 'Full-time' },
    { title: 'Receptionist', location: 'Washington, USA', type: 'Full-time' },
  ];

  const teamMembers = [
    { name: 'Dr. John Doe', img: 'https://randomuser.me/api/portraits/men/32.jpg', speciality: 'General Physician' },
    { name: 'Dr. Jane Smith', img: 'https://randomuser.me/api/portraits/women/44.jpg', speciality: 'Gynecologist' },
    { name: 'Dr. Kendra Wilson', img: 'https://randomuser.me/api/portraits/women/48.jpg', speciality: 'Dermatologist' },
    { name: 'Dr. Emily Davis', img: 'https://randomuser.me/api/portraits/women/68.jpg', speciality: 'Pediatrician' },
  ];

  return (
    <div className="relative overflow-hidden px-5 md:px-20 py-16 bg-gray-50">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300 rounded-full opacity-20 translate-x-1/2 translate-y-1/2"></div>

      {/* Header */}
      <div className="text-center text-3xl md:text-4xl font-bold text-gray-700 mb-10 relative z-10">
        JOIN <span className="text-blue-600">OUR CLINIC</span>
      </div>


      <div className="flex flex-col md:flex-row gap-12 items-center relative z-10 mb-16">
        <img
          className="w-full md:max-w-[500px] rounded-lg shadow-xl"
          src={assets.team}
          alt="Careers"
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600 text-sm md:text-base">
          <p>
            At <b>Prescripto Clinic</b>, we are always looking for talented healthcare professionals to join our team. 
            We value dedication, compassion, and a commitment to providing excellent patient care.
          </p>
          <p>
            We offer opportunities for doctors, nurses, medical assistants, and administrative staff to grow in a supportive 
            and professional environment.
          </p>
        </div>
      </div>

      <div className="text-2xl md:text-3xl mt-16 mb-6 text-center relative z-10">
        CURRENT <span className="text-blue-600 font-semibold">OPENINGS</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {jobOpenings.map((job, index) => (
          <div
            key={index}
            className="border rounded-lg p-6 bg-white hover:bg-blue-300 hover:text-white transition-all duration-300 cursor-pointer shadow-md"
          >
            <p className="text-lg font-semibold">{job.title}</p>
            <p className="text-gray-500">{job.location} • {job.type}</p>
            <button
              onClick={() => navigate("/contact")}
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>

      <div className="text-2xl md:text-3xl mt-16 mb-8 text-center relative z-10">
        MEET <span className="text-blue-600 font-semibold">OUR TEAM</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
        {teamMembers.map((item, index) => (
          <div key={index} className="flex flex-col items-center bg-white p-5 rounded-lg shadow-md hover:scale-105 transition-transform">
            <img
              className="w-32 h-32 rounded-full object-cover mb-3"
              src={item.img}
              alt={`Team Member ${index + 1}`}
            />
            <p className="font-semibold text-gray-700">{item.name}</p>
            <p className="text-gray-500 text-sm">{item.speciality}</p>
          </div>
        ))}
      </div>

          <div className="text-center py-10 bg-gradient-to-r from-blue-100 to-blue-50 rounded-lg mt-16 relative z-10">
              <p className="text-xl mb-4 font-medium">Interested in joining our clinic?</p>
              <button
                  onClick={() => {
                      navigate("/contact");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="bg-blue-600 text-white px-8 py-3 rounded-full cursor-pointer shadow-md hover:bg-blue-700 transition-colors"
              >
                  Contact Us
              </button>
          </div>
    </div>
  );
};

export default Careers;

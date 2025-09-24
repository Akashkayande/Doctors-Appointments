import React from 'react';
import { assets } from '../assets/assets_frontend/assets';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();

  // Placeholder images
  const placeholderAbout = assets.about_image;
  const featureIcons = {
    efficiency: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=100&q=80',
    convenience: 'https://th.bing.com/th/id/OIP.19JeKL7CkeBzAEuxim_xdQHaFS?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
    personalization: 'https://tse2.mm.bing.net/th/id/OIP.GX9eg0UtXTaI56qCLBCc2AAAAA?rs=1&pid=ImgDetMain&o=7&rm=3',
  };

  const features = [
    { title: 'Efficiency', desc: 'Streamlined appointment scheduling that fits into your busy lifestyle.', icon: featureIcons.efficiency },
    { title: 'Convenience', desc: 'Access to a network of trusted healthcare professionals in your area.', icon: featureIcons.convenience },
    { title: 'Personalization', desc: 'Tailored recommendations and reminders to help you stay on top of your health.', icon: featureIcons.personalization },
  ];

  const teamMembers = [
    { name: 'Dr. John Doe', img: 'https://randomuser.me/api/portraits/men/32.jpg', speciality: 'General Physician' },
    { name: 'Dr. Jane Smith', img: 'https://randomuser.me/api/portraits/women/44.jpg', speciality: 'Gynecologist' },
    { name: 'Dr. Kendra Wilson', img: 'https://randomuser.me/api/portraits/women/48.jpg', speciality: 'Dermatologist' },
    { name: 'Dr. Emily Davis', img: 'https://randomuser.me/api/portraits/women/68.jpg', speciality: 'Pediatrician' },
  ];

  return (
    <div className="relative overflow-hidden px-5 md:px-20 py-16 bg-gray-50">

      {/* Decorative background circles */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300 rounded-full opacity-20 translate-x-1/2 translate-y-1/2"></div>

      <div className="text-center text-3xl md:text-4xl font-bold text-gray-700 mb-10 relative z-10">
        ABOUT <span className="text-blue-600">US</span>
      </div>

      <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
        <img
          className="w-full md:max-w-[400px] rounded-lg shadow-xl"
          src={placeholderAbout}
          alt="About Us"
        />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600 text-sm md:text-base">
          <p>
            Welcome to <b>Prescripto</b>, your trusted partner in managing healthcare needs efficiently and conveniently. 
            We understand the importance of timely and accessible medical services.
          </p>
          <p>
            Our platform bridges the gap between patients and healthcare providers, offering streamlined appointment scheduling, 
            easy access to doctors, and personalized health management tools.
          </p>
          <b className="text-gray-800 text-lg">Our Vision</b>
          <p>
            To create a seamless healthcare experience for every user, making it easier to connect with trusted professionals 
            and manage your health proactively.
          </p>
          <b className="text-gray-800 text-lg">Our Mission</b>
          <p>
            To empower patients with technology-driven healthcare solutions while supporting healthcare providers to deliver efficient care.
          </p>
        </div>
      </div>

      <div className="text-2xl md:text-3xl mt-16 mb-6 text-center relative z-10">
        WHY <span className="text-blue-600 font-semibold">CHOOSE US</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        {features.map((feature, index) => (
          <div
            key={index}
            className="border rounded-lg px-10 py-8 flex flex-col items-center gap-4 text-gray-600 hover:bg-blue-600 hover:text-white transition-all duration-300 cursor-pointer shadow-md"
          >
            <img src={feature.icon} alt={feature.title} className="w-16 h-16 rounded-full" />
            <b className="text-lg">{feature.title}</b>
            <p className="text-center">{feature.desc}</p>
          </div>
        ))}
      </div>

      {/* Team Section */}
      <div className="text-2xl md:text-3xl mt-16 mb-8 text-center relative z-10">
        MEET <span className="text-blue-600 font-semibold">OUR TEAM</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-20 relative z-10">
        {teamMembers.map((member, index) => (
          <div key={index} className="flex flex-col items-center bg-white p-5 rounded-lg shadow-md hover:scale-105 transition-transform">
            <img
              className="w-32 h-32 rounded-full object-cover mb-3"
              src={member.img}
              alt={member.name}
            />
            <p className="font-semibold text-gray-700">{member.name}</p>
            <p className="text-gray-500 text-sm">{member.speciality}</p>
          </div>
        ))}
      </div>

      <div className="text-center py-10 bg-gradient-to-r from-blue-100 to-blue-50 rounded-lg relative z-10">
        <p className="text-xl mb-4 font-medium">Ready to experience seamless healthcare?</p>
        <button 
          onClick={()=>navigate("/doctors")} 
          className="bg-blue-600 text-white px-8 py-3 rounded-full cursor-pointer shadow-md hover:bg-blue-700 transition-colors"
        >
          Book an Appointment
        </button>
      </div>
    </div>
  );
};

export default About;

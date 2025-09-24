import React, { useState } from 'react';
import { assets } from '../assets/assets_frontend/assets';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const Contact = () => {
  const navigate = useNavigate();
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${backendUrl}/api/user/contact`, formData);
      if (response.data.success) {
        toast.success("Thank you! Our team will contact you shortly.");
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again later.");
    }
  };

  return (
    <div className="relative overflow-hidden px-5 md:px-20 py-16 bg-gray-50">

      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300 rounded-full opacity-20 translate-x-1/2 translate-y-1/2"></div>

      {/* Hero Section */}
      <div className="text-center text-3xl md:text-4xl font-bold text-gray-700 mb-10 relative z-10">
        CONTACT <span className="text-blue-600">US</span>
      </div>

      {/* Office Info */}
      <div className="flex flex-col md:flex-row gap-10 mb-16 relative z-10">
        <img
          className="w-full md:max-w-[400px] rounded-lg shadow-lg"
          src={assets.contact_image}
          alt="Contact"
        />
        <div className="flex flex-col justify-center gap-6">
          <p className="font-semibold text-lg text-gray-700">Our OFFICE</p>
          <p className="text-gray-500">
            54709 Willms station <br />
            Suite 350, Washington, USA
          </p>
          <p className="text-gray-500">
            Tel: (415) 555-0132 <br />
            Email: Akash@gmail.com
          </p>
          <p className="font-semibold text-lg text-gray-700 mt-4">Careers at PRESCRIPTO</p>
          <p className="text-gray-500">Learn more about our teams and job openings.</p>
          <button
            onClick={() => navigate("/careers")}
            className="border border-black px-8 py-3 text-sm cursor-pointer hover:bg-black hover:text-white transition-all duration-500 rounded-md"
          >
            Explore Jobs
          </button>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-white p-10 rounded-lg shadow-lg mb-16 relative z-10">
        <h2 className="text-2xl font-semibold text-gray-700 mb-8 text-center">Send Us a Message</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            type="text"
            placeholder="Your Name"
            className="border px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
            required
          />
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"
            placeholder="Your Email"
            className="border px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 w-full"
            required
          />
          <input
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            type="text"
            placeholder="Subject"
            className="border px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 w-full lg:col-span-2"
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows={5}
            className="border px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 w-full lg:col-span-2"
            required
          ></textarea>
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-md cursor-pointer hover:bg-blue-700 transition-colors lg:col-span-2"
          >
            Send Message
          </button>
        </form>
      </div>

       <div className="relative z-10 mb-16">
        <h2 className="text-2xl font-semibold text-gray-700 mb-6 text-center">What Our Patients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md hover:scale-105 transition-transform">
            <p className="text-gray-600 mb-4">"Prescripto made booking my appointment so easy! The doctors are professional and caring."</p>
            <p className="font-semibold text-gray-700">- John D.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:scale-105 transition-transform">
            <p className="text-gray-600 mb-4">"Excellent service and timely reminders. Highly recommend this clinic for family healthcare."</p>
            <p className="font-semibold text-gray-700">- Sarah W.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md hover:scale-105 transition-transform">
            <p className="text-gray-600 mb-4">"The online booking system is so convenient and the staff is very helpful."</p>
            <p className="font-semibold text-gray-700">- Michael R.</p>
          </div>
        </div>
      </div>

      <div className="text-center relative z-10 mb-16">
        <p className="text-lg text-gray-700 mb-4">Connect with us on social media</p>
        <div className="flex justify-center gap-6">
          <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform" />
          <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Twitter" className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform" />
          <img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" alt="LinkedIn" className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform" />
          <img src="https://cdn-icons-png.flaticon.com/512/733/733558.png" alt="Instagram" className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform" />
        </div>
      </div>

 
      <div className="text-center py-10 bg-gradient-to-r from-blue-100 to-blue-50 rounded-lg relative z-10">
        <p className="text-xl mb-4 font-medium">Ready to book your appointment?</p>
        <button
          onClick={() => {
            navigate("/doctors");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="bg-blue-600 text-white px-8 py-3 rounded-full cursor-pointer shadow-md hover:bg-blue-700 transition-colors"
        >
          Book Now
        </button>
      </div>


    </div>
  );
};

export default Contact;




     


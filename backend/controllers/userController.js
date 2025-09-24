import validator from "validator";
import bcrypt from "bcrypt";
import crypto from "crypto"
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import {v2 as cloudinary} from "cloudinary"
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import nodemailer from "nodemailer";


import razorpay from "razorpay";
const registerUser = async (req,res)=>{
    try {
        const {name,email,password} = req.body
        if(!name || !password || !email){
            return res.json({success:false,message:"Missing Details"})
        }
        if(!validator.isEmail(email)){
            return res.json({success:false,message:"enter a vaild email"})
        }
        if(password.length<8){
            return res.json({success:false,message:"enter a strong password"})
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        const userData = {
            name,email,password:hashedPassword
        }
        const newUser = new userModel(userData);
        const user = await newUser.save()

        const token = jwt.sign({id:user._id},process.env.JWT_SECRET)
        res.json({success:true,token})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
    }
}

const loginUser = async (req,res)=>{
    try {
        const {email,password} = req.body
        const user = await userModel.findOne({email})

        if(!user){
            return res.json({success:false,message:"User does not exist"})
        }
        const isMatch = await bcrypt.compare(password,user.password)

        if(isMatch){
            const token = jwt.sign({id:user._id},process.env.JWT_SECRET)
            return res.json({success:true,token})
        }else{
            return res.json({success:false,message:"Invaild credentials"})
        }
    } catch (error) {
        console.error(error);
        res.json({success:false,message:error.message})
        
    }
}

const getProfile = async (req,res)=>{
    try {
        const userData = await userModel.findById(req.userId).select("-password")
        res.json({success:true,userData})
    } catch (error) {
        console.error(error);
        res.json({success:false,message:error.message})
    }
}

const updateProfile = async (req, res) => {
  try {
    const {name, phone, address, dob, gender } = req.body;
    const imageFile = req.file; // Multer puts uploaded file here

    if (!name || !phone || !dob || !gender) {
      return res.json({ success: false, message: "Data Missing" });
    }

    // Parse address if it's a string
    let parsedAddress = address;
    if (typeof address === "string") {
      try {
        parsedAddress = JSON.parse(address);
      } catch {
        parsedAddress = { line1: "", line2: "" }; // fallback
      }
    }
    const updateData = { name, phone, address: parsedAddress, dob, gender };

    if (imageFile) {
      const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
        resource_type: "image",
      });
      updateData.image = imageUpload.secure_url;
    }

    const updatedUser = await userModel
      .findByIdAndUpdate(req.userId, updateData, { new: true })
      .select("-password");

    res.json({
      success: true,
      message: "Profile Updated Successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};

const bookAppointment = async (req,res) =>{
  try {
    const {docId,slotDate,slotTime} = req.body
    const docData = await doctorModel.findById(docId).select("-password")
    if(!docData.available){
      return res.json({success:false,message:"Doctor Not available"})
    }
    let slots_booked = docData.slots_booked
    if(slots_booked[slotDate]){
      if(slots_booked[slotDate].includes(slotTime)){
        return res.json({success:false,message:"slot Not available"})
      }else{
        slots_booked[slotDate].push(slotTime)
      }
    }else{
      slots_booked[slotDate] = []
      slots_booked[slotDate].push(slotTime)
    }
    const userData = await userModel.findById(req.userId).select("-password")

    delete docData.slots_booked

    const appointmentData = {userId:req.userId,docId,userData,docData,amount:docData.fees,slotTime,slotDate,date:Date.now()}
    const newAppointment = new appointmentModel(appointmentData)
    await newAppointment.save();

    await doctorModel.findByIdAndUpdate(docId,{slots_booked})
    res.json({success:true,message:"Appointment booked"})
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
}


const listAppointment = async (req,res)=>{
  try {
    const appointments = await appointmentModel.find({userId:req.userId})
    res.json({success:true,appointments})
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
}

const cancelAppointment = async(req,res)=>{
  try {
    const {appointmentId} = req.body
    const appointmentData = await appointmentModel.findById(appointmentId);
    if(appointmentData.userId !== req.userId){
      return res.json({success:false,message:"unauthorized action"})
    }
    await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true})

    const {docId,slotDate,slotTime} = appointmentData
    const doctorData = await doctorModel.findById(docId)

    let slots_booked = doctorData.slots_booked
    slots_booked[slotDate] = slots_booked[slotDate].filter(e => e !==slotTime)

    await doctorModel.findByIdAndUpdate(docId,{slots_booked})

    res.json({success:true,message:"Appointment cancelled"})  

   } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
}

const razorpayInstance = new razorpay({
  key_id:process.env.RAZORPAY_KEY_ID,
  key_secret:process.env.RAZORPAY_KEY_SECRET
})

const paymentRazorpay = async (req, res) => {

  try {
    const { appointmentId } = req.body
    const appointmentData = await appointmentModel.findById(appointmentId)

    if (!appointmentData || appointmentData.cancelled) {
      return res.json({ success: false, message: "Appointment Cancelled or not found" })
    }

    const options = {
      amount: Math.round(Number(appointmentData.amount) * 100),
      currency: "INR",
      receipt: appointmentId,
    }
    const order = await razorpayInstance.orders.create(options)
    res.json({ success:true, order })
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }

}

//api to verify payment,managing the payment status
const verifyRazorpay = async (req,res)=>{
  try {
    const {razorpay_order_id} = req.body
    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id)

    if(orderInfo.status === "paid"){
      await appointmentModel.findByIdAndUpdate(orderInfo.receipt,{payment:true})
      res.json({success:true,message:"Payment Successfull"})
    }else{
      res.json({success:false,message:"Payment failed"})
    }

  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
}

const sendMail = async(req,res)=>{
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }


     const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // your Gmail email
        pass: process.env.EMAIL_PASS, // Gmail App password
      },
    });

    // email options
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Thanks for contacting Prescripto:`,
      html: `
        <h2>Hello ${name},</h2>
        <p>Thank you for reaching out to us. We have received your message:</p>
        <p><b>Subject:</b> ${subject}</p>
        <p><b>Message:</b> ${message || "No message provided"}</p>
        <p>Our team will get back to you soon!</p>
        <p>Best regards,<br/>Prescripto Team</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
}



export {registerUser,getProfile,loginUser,updateProfile,bookAppointment,listAppointment,cancelAppointment,paymentRazorpay,verifyRazorpay,sendMail}
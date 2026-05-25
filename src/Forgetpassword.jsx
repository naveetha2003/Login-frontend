import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Forgetpassword() {

  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [msg, setMsg] = useState("")

  function handleSendOTP() {
    if (email === "") {
      setMsg("Please enter email")
    } else {
      setMsg("OTP sent successfully")
    }
  }

  return (
    <div className='h-screen w-screen flex items-center justify-center bg-gradient-to-br from-[#021B3A] via-[#0B4F6C] to-[#021B3A]'>

  <div className='bg-white/10 backdrop-blur-md border border-white/20p-10 rounded-2xl shadow-2xl w-[350px]'>

    
    <h1 className='text-4xl font-bold text-white text-center mt-4'>Forgot Password</h1>

    <p className='text-cyan-100 text-center mt-3'>Enter your Email to receive OTP</p>

    
    <input onChange={(e) => setEmail(e.target.value)} type="email" placeholder='Enter your Email'
      className='w-[90%] mt-6 h-[45px] rounded-lg bg-white/90 px-4 outline-none text-gray-700 mx-auto block'
    />

    
    <button onClick={handleSendOTP} className='w-[90%] mt-5 bg-cyan-400/20 border border-cyan-200/30text-white py-2 rounded-lg
      hover:bg-cyan-400/30 duration-300 mx-auto block' > Send OTP</button>
    <p
  className={`text-center mt-4 ${
    msg === "OTP sent successfully"
      ? "text-green-400"
      : "text-red-400"
  }`}
>
  {msg}
</p>
    
    <button onClick={() => navigate("/")}className='w-[90%] mt-4 mb-4 bg-black/30text-white py-2 border border-black p-2 rounded-lg
      hover:bg-black/50 duration-300 mx-auto block' > Back to Login</button>

  </div>
</div>
  )
}

export default Forgetpassword
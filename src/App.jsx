import { useState } from 'react'

import './App.css'
import avatar from './assets/avatar.png'
import padlock from './assets/padlock.png'
import people from './assets/people.png'
import { useNavigate } from "react-router-dom" 



function App() {


  const [user,setuser] = useState("")
  const [pass,setpass] = useState("")

  const navigate = useNavigate()

  function handleuser(evt)
  {
      setuser(evt.target.value)
  }

  function handlepass(evt)
    {
      setpass(evt.target.value)
    }

    
  

     function handleLogin(evt) {

    fetch("https://login-backend-7dgi.onrender.com//login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username: user,
        password: pass
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          navigate("/success")
        } else {
          navigate("/failed")
        }
      })
     }
    

  return(

    <div className='h-screen w-screen flex items-center justify-center bg-gradient-to-br from-[#021B3A] via-[#0B4F6C] to-[#021B3A]'>

  <div className='bg-black/30 backdrop-blur-md w-[340px] p-8 rounded-2xl shadow-2xl'>

    
    <h1 className='text-white text-5xl text-center font-light'> Member Login </h1>

    
    <div className='flex justify-center mt-5'>
      <img src={people} alt="people" className='w-20 h-20 object-contain' />
    </div>

   
    <div className='flex items-center bg-white/90 h-[48px] mt-6 rounded overflow-hidden'>

      <img src={avatar} alt="avatar" className='w-[48px] h-full p-2 bg-black/20' />

      <input onChange={handleuser} type="text" placeholder='Username'
        className='w-full h-full px-3 outline-none text-gray-700'/>
    </div>

    
    <div className='flex items-center bg-white/90 h-[48px] mt-4 rounded overflow-hidden'>

      <img src={padlock} alt="padlock" className='w-[48px] h-full p-2 bg-black/20' />

      <input
        onChange={handlepass} type="password" placeholder='Password'  className='w-full h-full px-3 outline-none text-gray-700' />
    </div>

    
    <div className='flex justify-between items-center mt-4 text-white text-sm'>

      <label className='flex items-center gap-2'>  
         <input type="checkbox" />  Remember Me </label>

      <button onClick={() => navigate("/forgetpassword")}className='text-cyan-200 hover:text-white'> Forgot Password?</button>

    </div>

    
    <button onClick={handleLogin} className='w-full mt-6 bg-black/40 text-white py-3 text-2xl tracking-widest rounded hover:bg-black/60 duration-300'  > LOGIN</button>

  </div>
</div>
    
  )
}


export default App
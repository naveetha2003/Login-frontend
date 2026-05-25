import { useNavigate } from "react-router-dom"

function Failed() {

  const navigate = useNavigate()

  function goHome() {
    navigate("/")
  }

  return (
    <div className='h-screen w-screen flex items-center justify-center bg-gradient-to-br from-[#021B3A] via-[#3A0B0B] to-[#021B3A]'>

  <div className='bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-2xl shadow-2xl text-center w-[350px]'>

    
    <div className='flex justify-center mb-4'>
      <div className='w-20 h-20 rounded-full bg-red-500 flex items-center justify-center text-white text-5xl'>
        ✕
      </div>
    </div>

   
    <h1 className='text-4xl font-bold text-white'>  Login Failed </h1>

    <p className='text-red-100 mt-3 text-lg'>  Invalid Username or Password </p>

    
    <button onClick={() => navigate("/")} className='mt-8 w-full bg-red-400/20 border border-red-200/30 text-white py-3 rounded-lg hover:bg-red-400/30 duration-300' >
      Try Again </button>

  </div>
</div>
  )
}

export default Failed
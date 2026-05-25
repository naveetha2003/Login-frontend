import { useNavigate } from "react-router-dom"

function Success() {

  const navigate = useNavigate()

  return (
    <div className='h-screen w-screen flex items-center justify-center bg-gradient-to-br from-[#021B3A] via-[#0B4F6C] to-[#021B3A]'>

  <div className='bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-2xl shadow-2xl text-center w-[350px]'>

   
    <div className='flex justify-center mb-4'>  <div className='w-20 h-20 rounded-full  bg-green-500 flex items-center justify-center text-white text-5xl'>
        ✓
      </div>
    </div>

    
    <h1 className='text-4xl font-bold text-white'> Login Successful</h1>

    <p className='text-cyan-100 mt-3 text-lg'> Welcome Back</p>

    
    <button
      onClick={() => navigate("/")} className='mt-8 w-full bg-cyan-400/20 border border-cyan-200/30 text-white py-3 rounded-lg
      hover:bg-cyan-400/30 duration-300' > Back to Login </button>

  </div>
</div>
  )
}

export default Success
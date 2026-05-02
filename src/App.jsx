import Form from './components/Form';
import { FaVanShuttle } from 'react-icons/fa6';
function App() {
 

  return (
   <div className='flex w-full h-screen'>
   <div className='w-full flex items-center justify-center lg:w-1/2'>
    <Form />
   </div>
   <div className='hidden relative lg:flex h-full w-1/2 items-center justify-center bg-gray-200'>
    <div className='w-60 h-60 bg-gradient-to-tr from-[#FF4D94]  to-[#B20E0E] rounded-full animate-spin'/>
    <div className='w-full h-1/2 absolute bottom-0 bg-white/10 backdrop-blur-lg'/>
    <div size={48} className='w-full h-1/2 absolute bottom-10.5 px-70'><FaVanShuttle size={48} className=' text-white -scale-x-100'/></div>
   </div>
   </div>
  )
}

export default App

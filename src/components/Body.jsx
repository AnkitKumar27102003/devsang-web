import { Outlet } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'

const Body = () => {
  return (
    <div className='flex flex-col min-h-dvh'>
      <Navbar/>

      <main className='flex-1'>
        <Outlet/>

      </main>

      <Footer/>
    </div>
  )
}

export default Body

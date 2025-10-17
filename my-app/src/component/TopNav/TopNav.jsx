import './TopNav.css'
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { SlLocationPin } from "react-icons/sl";


function TopNav() {
  return (
    <div className="TopNav bg-black py-2 text-sm text-white px-20 hidden lg:flex  items-center  justify-between">
        <div className='flex items-center gap-2'>
        <MdOutlinePhoneAndroid/>
        <span>01032407507</span>
        </div>
        <div>
          Sign up for 20% off your first order. Use code :
        </div>
        <div className='flex items-center gap-2'>
        <SlLocationPin/>
        <span>Find a Store</span>
        </div>
    </div>
  )
}

export default TopNav
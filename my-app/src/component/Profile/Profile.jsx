import React, { useContext } from 'react'
import './Profile.css'
import { authcontext } from '../../context/Authcontext'
import { Link } from 'react-router-dom';
import { MdOutlineChevronRight } from 'react-icons/md';


function Profile() {


    const {currentUser}=useContext(authcontext)
    console.log(currentUser);
    
  return (
    <>
      <div className='bg-gray-200 py-3'>
            <div className="container mx-auto  lg:px-10">
                    <div className="flex gap-2 items-center ">
                        <Link className=' opacity-70' to={'/'}>
                        Home
                        </Link>
                        <span><MdOutlineChevronRight /></span>

                        <p className='font-medium '>Profile</p>
                    </div>

            </div>
        </div>
 <div className="flex justify-center items-center min-h-screen bg-gray-100">
     <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md space-y-4 border border-gray-200">
         <h2 className="text-lg font-semibold text-gray-700"> Hello:{" "}  
         <span className="text-red-500 font-mono break-words"> {currentUser.id} </span> 
         </h2>
                    <div className="space-y-3">
                                    <div className="flex justify-between items-center border rounded-lg px-3 py-2 bg-gray-50"> 
                                            <p className="font-medium text-gray-600">Your First Name Is:</p> 
                                            <span className="text-red-500 font-semibold">{currentUser.firstName}</span> 
                                        </div> 
                                        <div className="flex justify-between items-center border rounded-lg px-3 py-2 bg-gray-50"> 
                                                <p className="font-medium text-gray-600">Your Last Name Is:</p>
                                                <span className="text-red-500 font-semibold">{currentUser.lastName}</span>
                                            </div>
                                            <div className="flex justify-between items-center border rounded-lg px-3 py-2 bg-gray-50">
                                                <p className="font-medium text-gray-600">Your Email Is:</p> <span className="text-red-500 font-semibold">{currentUser.email}</span>
                                                </div>
                                                <div className="flex justify-between items-center border rounded-lg px-3 py-2 bg-gray-50"> <p className="font-medium text-gray-600">Your Phone Is:</p> <span className="text-red-500 font-semibold">{currentUser.phone}</span>
                                                    </div>
                                     </div> 
                             </div> 
                             </div> 
    </>
                             ); } 
  


export default Profile
import React, { useContext, useEffect } from 'react'
import './Wishlist.css'
import { Link, useNavigate } from 'react-router-dom'
import { MdOutlineChevronRight } from 'react-icons/md'
import { wishList } from '../../context/WishListContext'
import { authcontext } from '../../context/Authcontext'
import Product from '../../component/Product/Product'

function Wishlist() {
  const{actionOnGetProducts , records}=useContext(wishList)
  const {currentUser}=useContext(authcontext)




  const productFullData=records.map(value =>({
    ...value , 
    isLiked : true ,
    isAuth : true 
  }))




  const navigate=useNavigate()
  useEffect(()=>{
    if (!currentUser) {
      navigate('/')
    }
      actionOnGetProducts('getProductFullInfo')
  } , [currentUser])




  return (
    <div className='Wishlist  mb-7'>
        <div className='bg-gray-200 py-3'>
            <div className="container mx-auto  lg:px-10">
                    <div className="flex gap-2 items-center ">
                        <Link className=' opacity-70' to={'/'}>
                        Home
                        </Link>
                        <span><MdOutlineChevronRight /></span>

                        <p className='font-medium '>My WishList</p>
                    </div>

            </div>
        </div>
         <div className='flex flex-col items-center justify-center gap-2 mt-15'>
            <b className='font-bold text-2xl'>My WishList </b>

          </div >
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 align-center ">
             {
              productFullData.map((value , index)=>(
                <Product key={index } value={value}/>
              ))
             }
            </div>
          </div>
    </div>
  )
}

export default Wishlist
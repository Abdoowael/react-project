import './Nav.css'
import logo from '../../assets/img/belle-logo-black_90x.png'
import { CiSearch } from "react-icons/ci";
import { FaUser } from "react-icons/fa";
import { RiHeart3Line } from "react-icons/ri";
import { MdOutlineShoppingBag } from "react-icons/md";
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { authcontext } from '../../context/Authcontext';
import { CgSearchLoading } from 'react-icons/cg';
import * as React from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { wishList } from '../../context/WishListContext';
import { cartcontext } from '../../context/CartContext';
import { useEffect, useState } from 'react';
import SimpleCartModal from '../../common/SimpleCartModal/SimpleCartModal';





function Nav() {

  const { currentUser, isloadingDataUser , logout}= useContext(authcontext)
  const { cartData } = useContext(cartcontext)

  // start wishlist

  const {actionOnGetProducts , cleanUpDataWhenSightOut , productsId}=useContext(wishList)
  useEffect(()=>{
    if (currentUser) {
      
      actionOnGetProducts('getProductId')
    }
  } , [currentUser])

  // end wishlist
  
   const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  
  

  
  const [showCartModal, setShowCartModal] = useState(false)
  const openCartModal = () => {
    
    setShowCartModal(true)
  }
  const closeCartModal = () => {
    setShowCartModal(false)
  }

  
  const totalCartItems = cartData.reduce((total, item) => total + item.amount, 0)

  return (
    <>
    <div className="Nav ">
        <div className='bg-white px-5 sm:px-7 md:px-10 lg:px-20 flex items-center justify-between '>
          <div className='flex items-center gap-10'>

        <img src={logo} />
        <ul className='flex text-[11px] uppercase font-bold '>
          <li >
            <Link to={''}  className=' block py-6 px-3 hover:text-orange-500 transition'> Home</Link>
          </li>
          <li>
            <a href="#" className=' block py-6 px-3 hover:text-orange-500 transition'> Shop</a>
          </li>
          <li>
            <Link to={'products'} className=' block py-6 px-3 hover:text-orange-500 transition'> Products</Link>
          </li>
          <li>
            <a href="#" className=' block py-6 px-3 hover:text-orange-500 transition'> Pages</a>
          </li>
          <li>
            <a href="#" className=' block py-6 px-3 hover:text-orange-500 transition'> Blog</a>
          </li>
          <li>
            <a href="#" className=' block py-6 px-3 hover:text-orange-500 transition'> Buy Now</a>
          </li>
        </ul>
          </div>

          <div className='flex items-center gap-8'>
            <div className='relative border border-b-gray-400 text-[14px] rounded-xl overflow-hidden'>
              <input type="text" className='focus:outline-none px-5 py-1  w-[100%]' placeholder='Search For Items' />
              <CiSearch className='absolute top-[50%] translate-[-50%] end-0 '/>

            </div>

            {
              isloadingDataUser?
                 <div className=' flex items-center justify-center gap-2  '>
                       <CgSearchLoading className='animate-ping'/> loading
                   </div>  
              :
              !isloadingDataUser && !currentUser?

            <Link to={'/login'}>
            <FaUser className='cursor-pointer'/>
            </Link>
            :

            
            <>
             <Button
        id="basic-button"
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
      >
        
            <p className='flex items-center gap-2 '> <FaUser/> Hello : {currentUser.firstName || (currentUser.email ? currentUser.email.split('@')[0] : 'User')}</p>
      </Button>
          <Menu
          id="basic-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          slotProps={{
            list: {
              'aria-labelledby': 'basic-button',
            },
          }}
        >
          <Link to={'/Profile'}>
          <MenuItem onClick={handleClose}>Profile</MenuItem>
          
          </Link>
          <MenuItem sx={{ width: '150px'}} className='hover:text-red-800' onClick={()=>{

            handleClose() ; logout() ; cleanUpDataWhenSightOut()
          }
            }>Logout</MenuItem>
        </Menu>
            </>

            }
            {
              currentUser?

            <Link to={'/Wishlist'} className='relative'>
            <RiHeart3Line className='cursor-pointer' />
            <sup className='absolute top-0 end-[-16px] font-medium text-[14px] text-red-600'> ({productsId.length})</sup>
            </Link>

              :
            <div  className='relative'>
            <RiHeart3Line className='cursor-pointer' />
            <sup className='absolute top-0 end-[-16px] text-[14px]'> (0)</sup>
            </div>


            }

            <div className='relative'>
            <MdOutlineShoppingBag 
              className='cursor-pointer hover:text-orange-500 transition-colors duration-300 text-2xl' 
              onClick={openCartModal}
              title="عرض السلة"
            />
            {totalCartItems > 0 && (
              <sup className='absolute top-0 end-[-16px] text-[14px] text-orange-500 font-medium'> ({totalCartItems})</sup>
            )}
            </div>

          </div>
        </div>

    </div>

  
    {showCartModal && 
      <SimpleCartModal
        onClose={closeCartModal}
      />
    }
    </>
  )
}

export default Nav
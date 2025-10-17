import { IconButton, InputAdornment,TextField } from '@mui/material'
import './Aouth.css'

import { Link, useNavigate } from 'react-router-dom'
import { useContext, useState } from 'react'
import { PiEyesFill } from "react-icons/pi";
import { PiEyeClosedBold } from "react-icons/pi";
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import loginchema from '../../validation/login';
import { authcontext } from '../../context/Authcontext';
import { CgSearchLoading } from 'react-icons/cg';
import { MdOutlineChevronRight } from 'react-icons/md'
import { showError } from '../../common/alerts'


function login() {

  const {loginhaderal , isloading} =useContext(authcontext)
  const [is,setis] =useState(false)
  const handeleay=()=>{setis(prev=>!prev)}


    const {register , handleSubmit , formState : {errors , isDirty , isValid}}=useForm({
      mode : 'all' ,
      resolver : zodResolver(loginchema)
    })


    const naviagte =useNavigate( )
    const loginhandelSubmit= async(data)=>{
      const res = await loginhaderal(data);
      if (res.success) {
        naviagte('/')
      }else{
        const message = formatFirebaseAuthError(res.message)
        showError('Sign in failed', message)
      }
    }

    const formatFirebaseAuthError = (raw) => {
      if (!raw) return 'Unexpected error, please try again.'
      if (raw.includes('auth/invalid-credential')) return 'Invalid email or password.'
      if (raw.includes('auth/invalid-email')) return 'This email is not valid.'
      if (raw.includes('auth/user-disabled')) return 'This account has been disabled.'
      if (raw.includes('auth/user-not-found')) return 'No account found with this email.'
      if (raw.includes('auth/wrong-password')) return 'Wrong password. Please try again.'
      if (raw.includes('auth/too-many-requests')) return 'Too many attempts, try again later.'
      return 'Unable to sign in. Please try again.'
    }
  return (
    <div>

        <div className='bg-gray-200 py-3'>
            <div className="container mx-auto  lg:px-10">
                    <div className="flex gap-2 items-center ">
                        <Link className=' opacity-70' to={'/'}>
                        Home
                        </Link>
                        <span><MdOutlineChevronRight /></span>

                        <p className='font-medium '>Login</p>
                    </div>

            </div>
        </div>
     <div className='container mx-auto py-28 px-10 sm:px-20 lg:px-36'>
              <div className=' w-[100%] flex flex-col gap-8 items-center'>
                <p className='text-2xl  font-medium  capitalize'> My Account</p>
                <div className="grid lg:grid-cols-2 gap-10 w-[100%]">

                <form onSubmit={handleSubmit(loginhandelSubmit)} className='flex flex-col p-10  border border-gray-400 gap-5'>

                    <p className='font-medium '> Login</p>
                    <p className=' opacity-85 text-sm '> If you have an account with us, please log in.</p>
                    
                      <TextField 
                      type='email'
                      label='email'
                       {...register('email')}
                       error={ errors.email  }
                       helperText={errors.email && errors.email.message}
                       />
                      
                      <TextField 
                      type={is ? 'text' : 'password'}
                      label='password'
                      {...register('password')}
                      error={ errors.password  }
                      helperText={errors.password && errors.password.message}
                        InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                      <IconButton onClick={handeleay}>
                      { is ? <PiEyesFill/> : <PiEyeClosedBold/> }
                      </IconButton>
                      
                      
                      </InputAdornment>
                    )
                  }}
                      />
                     <div className='flex justify-between items-center'>

                      <button
                        disabled ={!isValid || !isDirty || isloading}
                      className='bg-black text-white py-3 px-8 text-sm  p-2  w-[max-content] transition border border-dark cursor-pointer btn flex items-center justify-center font-medium rounded-4xl '>
                        
                        
                            {isloading?
                                          <div className=' flex items-center justify-center gap-2 text-white '>
                                              <CgSearchLoading className='animate-ping'/> loading
                                          </div>  
                                          :
                                          'Sign In'
                                          
                                          }
                        
                        </button>
                      <Link className=' underline hover:text-blue-600'> Forget Your Password?</Link>
                     </div>

                </form>

                <div className='flex flex-col p-10  border border-gray-400 gap-5'>
                    <p className=' text-2xl font-medium '>NEW CUSTOMER?</p>
                    <p className=' text-sm/relaxed opacity-70 font-medium '>Registering for this site allows you to access your order status and history. We’ll get a new account set up for you in no time. For this will only ask you for information necessary to make the purchase process faster and easier

                    </p>

                    <Link to={'/register'} className='bg-black text-white py-3 px-8 text-sm  p-2  w-[max-content] transition border border-dark cursor-pointer  hover:text-black hover:bg-white font-medium rounded-4xl '>Create an Account</Link>


                </div>
                      </div>
              </div>
            </div>
    </div>
  )
}

export default login
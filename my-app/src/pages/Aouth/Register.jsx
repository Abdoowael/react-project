import './Aouth.css'
import {IconButton, InputAdornment, TextField} from '@mui/material' 
import { useContext, useState } from 'react'
import { PiEyesFill } from "react-icons/pi";
import { PiEyeClosedBold } from "react-icons/pi";
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import registerSchema from '../../validation/register';
import { authcontext } from '../../context/Authcontext';
import { Link, useNavigate } from 'react-router-dom';
import { CgSearchLoading } from 'react-icons/cg'
import { MdOutlineChevronRight } from 'react-icons/md'



function Register() {
  const {registerhaderal , isloading} = useContext(authcontext)
  const [is,setis] =useState(false)
  const handeleay=()=>{setis(prev=>!prev)}

  const [iseye , setiseye]=useState(false)
  const handelconfirm=()=>{setiseye(ee=>!ee)}

  const {register , handleSubmit , formState : {errors , isDirty , isValid}}=useForm({
    mode : 'all' ,
    resolver : zodResolver(registerSchema)
  })

  const naviagte = useNavigate()



  const registerSubmitHandel= async(data)=>{
 let responsive=await registerhaderal(data) ;
 if(responsive.success){
  naviagte('/')

 }else{
  console.log(responsive.message);
  
 }
    
  }


  return (
    <div className="Register">

           <div className='bg-gray-200 py-3'>
            <div className="container mx-auto  lg:px-10">
                    <div className="flex gap-2 items-center ">
                        <Link className=' opacity-70' to={'/'}>
                        Home
                        </Link>
                        <span><MdOutlineChevronRight /></span>

                        <p className='font-medium '>Register</p>
                    </div>

            </div>
        </div>
        <div className='container mx-auto py-28 px-10 sm:px-20'>
          <div className=' w-[100%] flex flex-col gap-9 items-center'>
            <p className='text-2xl  font-medium  capitalize'> Create an Account</p>
            <form onSubmit={handleSubmit(registerSubmitHandel)} className='flex flex-col xl:w-[50%] gap-5'>
                <div className='grid grid-cols-2 gap-5'>
                  <TextField 
                  {...register('firstName')}
                  type='text'
                  label='First Name'
                  error={ errors.firstName  }
                  helperText={errors.firstName && errors.firstName.message}
                  />
                  <TextField 
                  {...register('lastName')}
                  type='text'
                  label='Last Name'
                  error={ errors.lastName  }
                  helperText={errors.lastName && errors.lastName.message}
                  />
                </div>
                  <TextField 
                  type='email'
                  label='email'
                  {...register('email')}
                  error={ errors.email  }
                  helperText={errors.email && errors.email.message}
                  />
                  <TextField 
                  {...register('phone')}
                  type='number'
                  label='phone Number'
                  error={ errors.phone  }
                  helperText={errors.phone && errors.phone.message}
                  />
                  <TextField 
                  {...register('password')}
                  fullWidth
                  type={is ? 'text' : 'password'}
                  label='password'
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
                  <TextField 
                  {...register('confirmPassword')}
                  type={is ? 'text' : 'password'}
                  label='Confirm Password'
                  error={ errors.confirmPassword  }
                  helperText={errors.confirmPassword && errors.confirmPassword.message}
                   InputProps={{
                     endAdornment: (
                       <InputAdornment position='end'>
                      <IconButton onClick={handelconfirm}>
                      { iseye ? <PiEyesFill/> : <PiEyeClosedBold/> }
                      </IconButton>
                      
                      
                      </InputAdornment>
                    )
                  }}
                  />

                  <button
                  disabled ={!isValid || !isDirty || isloading}
                  className='bg-black text-white py-2 btn text-lg p-2 items-center justify-center transition border border-dark cursor-pointer   mx-auto w-[100%] rounded-4xl '>

                    {isloading?
                  <div className=' flex items-center justify-center gap-2 text-white '>
                      <CgSearchLoading className='animate-ping'/> loading
                  </div>  
                  :
                  'submit'
                  
                  }
                  </button>
            </form>
          </div>
        </div>
    </div>
  )
}

export default Register
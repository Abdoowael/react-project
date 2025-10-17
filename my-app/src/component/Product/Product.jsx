import './Product.css'
import { FaHeart , FaShoppingBag , FaSearch, FaRegHeart } from 'react-icons/fa'
import {  useContext, useEffect, useRef, useState } from 'react'
import { wishList } from '../../context/WishListContext'
import {motion , AnimatePresence} from 'framer-motion'
import CartModal from '../../common/CartModal/CartModal'
import QuickViewModal from '../../common/QuickViewModal/QuickViewModal'
import { showWarning } from '../../common/alerts'


function Product( {value}) {

  // Start Cart Modal Logic
  const [ProductData , setProductData] =useState(null)
  const oPenCartModal =(val)=>{
    setProductData(val)
  }
  const CloseCartModal=()=>{
    setProductData(null)
  }
  // end Cart Modal Logic

  // Start Quick View Modal Logic
  const [QuickViewData, setQuickViewData] = useState(null)
  const openQuickView = (val) => {
    console.log('Opening quick view for:', val.title)
    setQuickViewData(val)
  }
  const closeQuickView = () => {
    setQuickViewData(null)
  }
  // end Quick View Modal Logic
  // start wishlist
  const {actionlikeOrNotLike } =useContext(wishList)
  const handelWishList=(id)=>{
  actionlikeOrNotLike(id)
  }
  
  
  // end wishlist
  
  
  const finalPrice = value.basePrice - (value.basePrice *value.discount?.precentage /100 )

  const [time , setTime] = useState(getTime())
  const [active , setActive] = useState(null)
  const imgref=useRef( )
  const handelChangeImgByColor=(colorData)=>{
      imgref.current.setAttribute('src' , colorData.image)

      setActive(colorData.id)
  }
  function getTime(){
    let tim=new Date( value.discount?.endDate) - new Date()

        if (tim<=0)return null 

    return{
      days: Math.floor(tim/(1000 * 60 * 60 * 24)),
      Hours: Math.floor((tim/(1000 * 60 * 60 ))%24),
      Min: Math.floor((tim/(1000 * 60   ))%60),
      sec: Math.floor((tim/1000  )%60),
    }
          
        
  }
  useEffect(()=>{
    let x=setInterval(()=>{
      setTime(getTime())
    } , 1000)

    return()=> clearInterval(x)
  
  } , [value.discount?.endDate])
   
  return (
    <>
    <div className='product relative' >
            <div className=' relative overflow-hidden im'>

              
            <img className="w-full max-w-[400px] rounded-2xl" src={value?.mainImage}ref={imgref} />

              <div className=' absolute flex gap-2  transition icon'>
  {
  value.isAuth ? (
    <button
      type="button"   
      onClick={() => {
        
        handelWishList(value?.id);
      }}
      className='bg-black text-white border-none rounded-full p-2.5 cursor-pointer text-[16px] hover:bg-gray-800 transition-colors duration-300'
    >
      { value.isLiked ? <FaHeart/> : <FaRegHeart/> }
    </button>
  ) : (
    <button
      type="button"
      onClick={() => {
        
        
        showWarning('Login required', 'Please login first')
      }}
      className='bg-black text-white border-none rounded-full p-2.5 cursor-pointer text-[16px] hover:bg-gray-800 transition-colors duration-300'
    >
      <FaRegHeart/>
    </button>
  )
}

                <button 
                    type='button' 
                    className='bg-black text-white border-none rounded-full p-2.5 cursor-pointer text-[16px] hover:bg-gray-800 transition-colors duration-300 hover:scale-110' 
                    onClick={()=>oPenCartModal(value)}
                    title="Add to Cart"
                >
                    <FaShoppingBag/>
                </button>
                <button 
                    type='button' 
                    className='bg-black text-white border-none rounded-full p-2.5 cursor-pointer text-[16px] hover:bg-gray-800 transition-colors duration-300 hover:scale-110' 
                    onClick={()=>openQuickView(value)}
                    title="Quick View"
                >
                    <FaSearch/>
                </button>
              </div>

              <div className="counterDown flex gap-6 items-center absolute opacity-100 transition justify-center">
              {
                (value.discount && time)&&
                <>
                  <div className='flex flex-col gap-0.5 font-semibold text-sm '>
                    <b>{time.days}</b>
                    <p>Days</p>
                  </div>
                  <div className='flex flex-col gap-0.5 font-semibold text-sm '>
                    <b>{time.Hours}</b>
                    <p>Hrs</p>
                  </div>
                  <div className='flex flex-col gap-0.5 font-semibold text-sm '>
                    <b>{time.Min}</b>
                    <p>Min</p>
                  </div>
                  <div className='flex flex-col gap-0.5 font-semibold text-sm '>
                    <b>{time.sec}</b>
                    <p>sec</p>
                  </div>
              
              </>
                }
                </div>
            </div>
            <div className=' flex flex-col justify-center items-center'>
           <h2 className='text-[18px]'>{value.title}</h2>
           
              {
                ( value.discount && time)? 
                <p className="text-sm flex gap-1  "> <del className=' opacity-70 text-red-600 line-clamp-none'>${value.basePrice}</del> ${finalPrice.toFixed(2)} </p>
                :
                <p className="text-sm flex gap-1  "> ${value.basePrice}</p>
                
              }
              </div>
                <div className=' var mt-3'>
                  {
                    value.colors?.map((colorData , index)=>(
                      
                      <button
                      type='button'
                      onClick={()=>handelChangeImgByColor(colorData)}
                      key={index}
                      
                      style={{
                        background:colorData.color , 
                        outlineColor:active===colorData.id? '#000' :'#ddd',
                        opacity:active===colorData.id? 1 :0.5,

                      }}
                      >
                        <span>{colorData.color}</span>
                      </button>
                      
                    ))
                    
                    
                    
                    
                    
                    
                  }
                </div>
                {
                  (value.discount&& time)&&
                  <div className="discount">-{value.discount.precentage}% </div>
                }
                {
                  
                  <AnimatePresence>

                  {(value.isLiked && value.isAuth)&&
                  <motion.div
                  onClick={()=>handelWishList(value?.id)}
                  variants={{
                    hidden: {opacity:0 , scale:0} ,
                    visible:{opacity:1.2 , scale:1}
                  }}
                  exit={{opacity:0 , scale:0}}
     transition={{duration:0.5, ease:'anticipate'}}
     initial='hidden'
     animate='visible'
                  className=' absolute  cursor-pointer hover:scale-100 top-7 end-7 z-10 transition-all duration-300'
                  
                  >
                    <FaHeart color='red' />
                  </motion.div>}
                  
                </AnimatePresence>
                }
           
        </div>
                
{

  ProductData && 


        <CartModal
        value={ProductData}
        onClose={CloseCartModal}
        />

      }

{
  QuickViewData && 
  <QuickViewModal
  value={QuickViewData}
  onClose={closeQuickView}
  />
}
                </>

  )
}

export default Product
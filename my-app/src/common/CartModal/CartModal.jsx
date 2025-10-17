import React, { useContext, useEffect, useState } from 'react'
import "./CartModal.css"
import { motion, AnimatePresence } from 'framer-motion'
import { cartcontext } from '../../context/CartContext'
import { showAddedToCart, showWarning } from '../alerts'


function CartModal({value , onClose}) {
    const {addToCart, cartData}=useContext(cartcontext)

        const TimeLeft= new Date( value.discount?.endDate) - new Date() >=0  


    const hascolor=Array.isArray(value.colors) && value.colors?.length>0
    const hasModel=Array.isArray(value.model) && value.model?.length>0

    const [selectedColor , setSelectedColor] = useState(null)
    const [selectedModel , setSelectedModel] = useState(null)


    const Price=()=>{
        if (selectedModel) {
            const modelPrice = value.model?.find(el => el.modelId===selectedModel)?.Price
            return TimeLeft?modelPrice - (modelPrice *value.discount?.precentage /100 ) : modelPrice
        }

        return TimeLeft? value.basePrice - ( value.basePrice *value.discount?.precentage /100 ) : value.basePrice

    }


    const KeyId = ()=>{
        if (selectedColor) {
            return `${value.id}-${selectedColor}`
        }
        if (selectedModel) {
            return `${value.id}-${selectedModel}`
        }
        return value.id
    }
     const image=()=>{
        if (selectedColor) {
            return value.colors?.find(el=>el.color===selectedColor)?.image
        }
        if (selectedModel) {
            return value.model?.find(el=>el.modelId===selectedModel)?.image || value.mainImage
        }
        return value.mainImage
        }

    const stock=()=>{
        let baseStock
        if (selectedColor) {
            baseStock = value.colors?.find(el=>el.color===selectedColor)?.stock
        } else if (selectedModel) {
            baseStock = value.model?.find(el=>el.modelId===selectedModel)?.stock 
        } else {
            baseStock = value.stock
        }
        const key = KeyId()
        const inCart = cartData.find(item => item.id === key)?.amount || 0
        const remaining = Math.max(0, (baseStock ?? 0) - inCart)
        return remaining
        }

        const [counter , setCounter]=useState(1)

        const handelCounter=(mode)=>{
            if (mode=='plus') {
                setCounter(prev=>++prev)
            }else{
                setCounter(prev=>--prev)
            }
        }

        const handelAddToCart=()=>{
            if (stock() <= 0) {
                showWarning('Out of stock', 'لا يمكن إضافة هذا المنتج لأنه غير متوفر حالياً')
                return
            }
            const payload={
                id:KeyId(),
                image : image() ,
                price :  Price(),
                stock: stock() ,
                title : value.title , 
            }
                addToCart(payload , counter)
                showAddedToCart(value.title, counter)
                
        }
   





    useEffect(()=>{
        if (!value) return 
        setSelectedColor(null)
        setSelectedModel(null)

        if (hascolor) setSelectedColor(value.colors[0].color)
        if (!hascolor && hasModel) setSelectedModel(value.model[0].modelId)
    } , [value])

  return (
    <>
    <AnimatePresence>
        {value&&
        
        <motion.div 
         variants={{
                        hidden: {opacity:0 , scale:0} ,
                        visible:{opacity:1 , scale:1 , translate : '-50% -50%'}
                      }}
                      exit={{opacity:0 , scale:0}}
         transition={{duration:0.5, ease:'anticipate'}}
         initial='hidden'
         animate='visible'
        className='fixed  top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl z-[9999] max-h-[90vh] overflow-y-auto max-w-lg w-full mx-4'> 
            <div className='p-6 flex flex-col gap-4'>
            <p className='text-2xl font-semibold text-gray-800'> {value.title}</p>
            <div className='flex items-center justify-between'>
            <p className='text-xl font-medium text-gray-700'> ${Price()}</p>
            <p className='text-sm text-green-600 font-medium'> 
                Available ({stock()}) pieces - Can add ({stock() - counter}) more
            </p>

            </div>

            {hascolor &&
            
            <div>
            <p className='text-lg font-medium text-gray-700'> Color: {selectedColor}</p>
            <div className=' flex my-2 '>
                {
                    value.colors?.map((el , index)=>(
                        <div
                        onClick={()=>{setSelectedColor(el.color) ; setCounter(1)}}
                        key={index} className={`w-13 cursor-pointer h-13 p-1 rounded-full
                        ${selectedColor==el.color? 'border border-b-gray-900'  : ''}
                        `}>
                            <img src={el.image} className='w-[100%] h-[100%] rounded-full'  />
                        </div>
                    ))
                }
            </div>

            </div>
            }
            {hasModel &&
            
            <div>
            <p className='text-lg font-medium text-gray-700'> Model: {selectedModel}</p>
            <div className=' flex my-2 flex-wrap gap-3'>
                {
                    value.model?.map((el , index)=>(
                        <div
                        onClick={()=>{setSelectedModel(el.modelId) ; setCounter(1)} }
                        key={index} className={` rounded-3xl cursor-pointer transition duration-500 text-md border border-black px-5 py-2 
                            ${selectedModel==el.modelId? 'bg-black text-white' : ''}`}
                        >
                            {el.modelId}
                        </div>
                    ))
                }
            </div>

            </div>
            }
            <div className='flex gap-3'>
                <div className='w-40  rounded-3xl flex items-center overflow-hidden justify-between border border-gray-400'>
                    <button onClick={()=>handelCounter('minus')} 
                    disabled={counter<=1}
                    className='w-12 text-2xl border-e py-2 cursor-pointer hover:bg-gray-300  border-gray-400 text-center disabled:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed'>-</button>
                    <div>{counter}</div>
                    <button onClick={()=>handelCounter('plus')}
                    disabled={counter >=stock()}
                    className='w-12 text-2xl border-s py-2 cursor-pointer hover:bg-gray-300  border-gray-400 text-center disabled:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed'>+</button>
                </div>


                

                    <button className='bg-black hover:bg-black text-white transition duration-200 hover:-translate-y-1 w-60 cursor-pointer active:bg-black py-3 rounded-3xl text-center font-semibold disabled:translate-0  disabled:opacity-80 disabled:cursor-not-allowed'
                    onClick={()=>handelAddToCart()}
                    disabled={stock() <= 0}
                    
                    
                    
                    >
                    
                    { stock() <= 0 ? 'Out of Stock' : 'Add to Cart' }
                </button>
                
            </div>
            
            </div>

        </motion.div>
        
        }
    </AnimatePresence>

    
    <AnimatePresence>
        {value &&
            <motion.div
                variants={{
                    hidden: { opacity: 0, visibility: 'hidden' },
                    visible: { opacity: 1, visibility: 'visible' }
                }}
                exit={{ opacity: 0, visibility: 'hidden' }}
                transition={{ duration: 0.5, ease: 'anticipate' }}
                initial='hidden'
                animate='visible'
                className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 z-[9998] backdrop-blur-sm"
                onClick={onClose}
            ></motion.div>
        }
    </AnimatePresence>



    <AnimatePresence>
        {value&&
        
        <motion.div 
         variants={{
                        hidden: {opacity:0 , visibility:'hidden'} ,
                        visible:{opacity:1.2 ,  visibility : 'visible'}
                      }}
                      exit={{opacity:0 ,visibility:'hidden'}}
         transition={{duration:0.5, ease:'anticipate'}}
         initial='hidden'
         animate='visible'
      className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 z-40 backdrop-blur-sm"
        onClick={onClose}
      
      ></motion.div>
        
        
        }
    </AnimatePresence>

    </>
  )
}

export default CartModal
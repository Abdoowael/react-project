import React, { useContext, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cartcontext } from '../../context/CartContext'
import { FaHeart, FaRegHeart, FaTimes } from 'react-icons/fa'
import { wishList } from '../../context/WishListContext'
import { showAddedToCart, showWarning } from '../alerts'
// import { showWarning } from '../alerts'

function QuickViewModal({ value, onClose }) {
    const { addToCart, cartData } = useContext(cartcontext)
    const { actionlikeOrNotLike } = useContext(wishList)

    const TimeLeft = new Date(value.discount?.endDate) - new Date() >= 0

    const hascolor = Array.isArray(value.colors) && value.colors?.length > 0
    const hasModel = Array.isArray(value.model) && value.model?.length > 0

    const [selectedColor, setSelectedColor] = useState(null)
    const [selectedModel, setSelectedModel] = useState(null)
    const [counter, setCounter] = useState(1)
    const [currentImage, setCurrentImage] = useState(value?.mainImage)

    const Price = () => {
        if (selectedModel) {
            const modelPrice = value.model?.find(el => el.modelId === selectedModel)?.Price
            return TimeLeft ? modelPrice - (modelPrice * value.discount?.precentage / 100) : modelPrice
        }
        return TimeLeft ? value.basePrice - (value.basePrice * value.discount?.precentage / 100) : value.basePrice
    }

    const KeyId = () => {
        if (selectedColor) {
            return `${value.id}-${selectedColor}`
        }
        if (selectedModel) {
            return `${value.id}-${selectedModel}`
        }
        return value.id
    }

    const image = () => {
        if (selectedColor) {
            return value.colors?.find(el => el.color === selectedColor)?.image
        }
        if (selectedModel) {
            return value.model?.find(el => el.modelId === selectedModel)?.image || value.mainImage
        }
        return value.mainImage
    }

    const stock = () => {
        let baseStock
        if (selectedColor) {
            baseStock = value.colors?.find(el => el.color === selectedColor)?.stock
        } else if (selectedModel) {
            baseStock = value.model?.find(el => el.modelId === selectedModel)?.stock
        } else {
            baseStock = value.stock
        }
        const key = KeyId()
        const inCart = cartData.find(item => item.id === key)?.amount || 0
        const remaining = Math.max(0, (baseStock ?? 0) - inCart)
        return remaining
    }

    const handelCounter = (mode) => {
        if (mode === 'plus') {
            setCounter(prev => ++prev)
        } else {
            setCounter(prev => --prev)
        }
    }

    const handelAddToCart = () => {
        const payload = {
            id: KeyId(),
            image: image(),
            price: Price(),
            stock: stock(),
            title: value.title,
        }
        if (stock() <= 0) {
            showWarning('Out of stock', 'لا يمكن إضافة هذا المنتج لأنه غير متوفر حالياً')
            return
        }
        addToCart(payload, counter)
        showAddedToCart(value.title, counter)
        
        
    }

    const handelWishList = (id) => {
        actionlikeOrNotLike(id)
    }

    const handleColorChange = (colorData) => {
        setSelectedColor(colorData.color)
        setCurrentImage(colorData.image)
        setCounter(1)
    }

    const handleModelChange = (modelData) => {
        setSelectedModel(modelData.modelId)
        setCurrentImage(modelData.image || value.mainImage)
        setCounter(1)
    }

    useEffect(() => {
        if (!value) return
        setSelectedColor(null)
        setSelectedModel(null)
        setCurrentImage(value.mainImage)

        if (hascolor) {
            setSelectedColor(value.colors[0].color)
            setCurrentImage(value.colors[0].image)
        }
        if (!hascolor && hasModel) {
            setSelectedModel(value.model[0].modelId)
            setCurrentImage(value.model[0].image || value.mainImage)
        }
    }, [value])

    return (
        <>
            <AnimatePresence>
                {value &&
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, scale: 0 },
                            visible: { opacity: 1, scale: 1, translate: '-50% -50%' }
                        }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ duration: 0.5, ease: 'anticipate' }}
                        initial='hidden'
                        animate='visible'
                        className='fixed top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl z-50 max-h-[90vh] overflow-y-auto max-w-4xl w-full mx-4'
                    >
                        <div className='relative p-8'>
                        
                            <button 
                                onClick={onClose}
                                className='absolute top-4 left-4 bg-gray-100 hover:bg-gray-200 border-none rounded-full w-10 h-10 flex items-center justify-center cursor-pointer text-lg text-gray-600 hover:text-gray-800 transition-all duration-300 z-10'
                            >
                                <FaTimes />
                            </button>

                            <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 items-start'>
                            
                                <div className='flex flex-col gap-5'>
                                    <div className='relative rounded-2xl overflow-hidden bg-gray-50'>
                                        <img 
                                            src={currentImage} 
                                            alt={value.title}
                                            className='w-full h-96 object-cover transition-transform duration-300 hover:scale-105'
                                        />
                                        {value.discount && TimeLeft && (
                                            <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-2 rounded-full font-bold text-sm">
                                                -{value.discount.precentage}%
                                            </div>
                                        )}
                                    </div>
                                    
                                    
                                    <div className='flex gap-2 overflow-x-auto p-1'>
                                        <img 
                                            src={value.mainImage}
                                            onClick={() => setCurrentImage(value.mainImage)}
                                            className={`w-20 h-20 object-cover rounded-xl cursor-pointer border-2 transition-all duration-300 flex-shrink-0 hover:border-blue-500 hover:scale-105 ${
                                                currentImage === value.mainImage 
                                                    ? 'border-blue-500 shadow-lg shadow-blue-200' 
                                                    : 'border-transparent'
                                            }`}
                                        />
                                        {value.colors?.map((color, index) => (
                                            <img 
                                                key={index}
                                                src={color.image}
                                                onClick={() => setCurrentImage(color.image)}
                                                className={`w-20 h-20 object-cover rounded-xl cursor-pointer border-2 transition-all duration-300 flex-shrink-0 hover:border-blue-500 hover:scale-105 ${
                                                    currentImage === color.image 
                                                        ? 'border-blue-500 shadow-lg shadow-blue-200' 
                                                        : 'border-transparent'
                                                }`}
                                            />
                                        ))}
                                    </div>
                                </div>

                            
                                <div className='flex flex-col gap-6'>
                                    <h2 className='text-3xl font-bold text-gray-800 leading-tight'>{value.title}</h2>
                                    
                                    <div className='flex flex-col gap-3'>
                                        <div className='flex items-center gap-4'>
                                            {value.discount && TimeLeft ? (
                                                <div className='flex items-center gap-3'>
                                                    <span className='text-lg text-gray-500 line-through'>${value.basePrice}</span>
                                                    <span className='text-2xl font-bold text-red-500'>${Price().toFixed(2)}</span>
                                                </div>
                                            ) : (
                                                <span className='text-2xl font-bold text-gray-800'>${value.basePrice}</span>
                                            )}
                                        </div>
                                        <p className='text-sm text-green-600 font-medium'>
                                            Available ({stock()}) pieces Only
                                        </p>
                                    </div>

                                    
                                    {hascolor &&
                                        <div className='flex flex-col gap-4'>
                                            <p className='text-base font-semibold text-gray-800'>Color: {selectedColor}</p>
                                            <div className='flex gap-3 flex-wrap'>
                                                {value.colors?.map((color, index) => (
                                                    <div
                                                        key={index}
                                                        onClick={() => handleColorChange(color)}
                                                        className={`w-12 h-12 rounded-full overflow-hidden cursor-pointer border-3 transition-all duration-300 hover:scale-110 ${
                                                            selectedColor === color.color 
                                                                ? 'border-blue-500 shadow-lg shadow-blue-200' 
                                                                : 'border-transparent'
                                                        }`}
                                                    >
                                                        <img src={color.image} alt={color.color} className='w-full h-full object-cover' />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    }

                                    
                                    {hasModel &&
                                        <div className='flex flex-col gap-4'>
                                            <p className='text-base font-semibold text-gray-800'>Model: {selectedModel}</p>
                                            <div className='flex gap-3 flex-wrap'>
                                                {value.model?.map((model, index) => (
                                                    <div
                                                        key={index}
                                                        onClick={() => handleModelChange(model)}
                                                        className={`px-5 py-3 border-2 rounded-full cursor-pointer transition-all duration-300 font-medium ${
                                                            selectedModel === model.modelId 
                                                                ? 'bg-blue-500 text-white border-blue-500' 
                                                                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-500 hover:bg-blue-50'
                                                        }`}
                                                    >
                                                        {model.modelId}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    }

                            
                                    <div className='flex items-center gap-5'>
                                        <p className='text-base font-semibold text-gray-800'>Quantity:</p>
                                        <div className='flex items-center border-2 border-gray-300 rounded-full overflow-hidden'>
                                            <button 
                                                onClick={() => handelCounter('minus')}
                                                disabled={counter <= 1}
                                                className='w-10 h-10 border-none bg-gray-100 hover:bg-gray-200 cursor-pointer text-lg font-bold transition-all duration-300 flex items-center justify-center disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed'
                                            >
                                                -
                                            </button>
                                            <span className='w-16 h-10 flex items-center justify-center font-bold text-base bg-white'>{counter}</span>
                                            <button 
                                                onClick={() => handelCounter('plus')}
                                                disabled={counter >= stock()}
                                                className='w-10 h-10 border-none bg-gray-100 hover:bg-gray-200 cursor-pointer text-lg font-bold transition-all duration-300 flex items-center justify-center disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed'
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    
                                    <div className='flex flex-col gap-4'>
                                        
                                        <button 
                                            onClick={handelAddToCart}
                                            className='bg-black hover:bg-black text-white border-none py-4 px-8 rounded-full text-base font-semibold cursor-pointer transition-all duration-300 text-center hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-300 disabled:translate-0 disabled:text-gray-400 disabled:cursor-not-allowed'
                                        >
                                           {'  Add to Cart' }
                                        </button>


                                        
                                        {value.isAuth ? (
                                            <button
                                                onClick={() => handelWishList(value?.id)}
                                                className={`flex items-center justify-center gap-2 py-3 px-6 border-2 rounded-full text-sm font-medium cursor-pointer transition-all duration-300 ${
                                                    value.isLiked 
                                                        ? 'bg-red-500 text-white border-red-500 hover:bg-red-600' 
                                                        : 'bg-white text-gray-600 border-gray-300 hover:border-red-500 hover:text-red-500 hover:bg-red-50'
                                                }`}
                                            >
                                                {value.isLiked ? <FaHeart /> : <FaRegHeart />}
                                                {value.isLiked ? 'Wishlisted' : 'Add to Wishlist'}
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => showWarning('Login required', 'Please login first')}
                                                className='flex items-center justify-center gap-2 py-3 px-6 border-2 border-gray-300 rounded-full text-sm font-medium cursor-pointer transition-all duration-300 bg-white text-gray-600 hover:border-red-500 hover:text-red-500 hover:bg-red-50'
                                            >
                                                <FaRegHeart />
                                                Add to Wishlist
                                            </button>
                                        )}
                                    </div>
                                </div>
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
                        className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 z-40 backdrop-blur-sm"
                        onClick={onClose}
                    ></motion.div>
                }
            </AnimatePresence>
        </>
    )
}

export default QuickViewModal
import React, { useContext } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cartcontext } from '../../context/CartContext'
import { authcontext } from '../../context/Authcontext'
import { FaTimes, FaTrash, FaPlus, FaMinus } from 'react-icons/fa'
import { showWarning, showInfo, showConfirm, showSuccess } from '../alerts'

function SimpleCartModal({ onClose }) {
    const { cartData, removeFromCart, updateQuantity, clearCart } = useContext(cartcontext)
    const { currentUser } = useContext(authcontext)

    const calculateTotal = () => {
        return cartData.reduce((total, item) => total + (item.price * item.amount), 0)
    }

    const handleCheckout = async () => {
        
        if (!currentUser) {
            await showWarning('Login required', 'U Should Login First')
            return
        }

        
        if (cartData.length === 0) {
            await showInfo('Empty cart', 'Cart is Empty')
            return
        }

        
        const confirmCheckout = await showConfirm({
            title: 'Complete the order?',
            text: `Total Price: $${calculateTotal().toFixed(2)}`,
            confirmButtonText: 'Yes, checkout',
            cancelButtonText: 'Not now',
            icon: 'warning'
        })

        if (confirmCheckout) {
            
            clearCart()
            
            
            onClose()
            
        
            await showSuccess('Done!', 'Your Request Has Been Successfully Completed 🎉')
        }
    }

    return (
        <>
            <AnimatePresence>
                <motion.div
                    variants={{
                        hidden: { opacity: 0, scale: 0 },
                        visible: { opacity: 1, scale: 1, translate: '-50% -50%' }
                    }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    initial='hidden'
                    animate='visible'
                    className='fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl z-[9999] max-h-[80vh] overflow-y-auto max-w-lg w-full mx-4'
                >
                    <div className='p-6'>
                        
                        <div className='flex items-center justify-between mb-4'>
                            <h2 className='text-xl font-bold text-gray-800'>Shopping Cart</h2>
                            <button 
                                onClick={onClose}
                                className='bg-gray-100 hover:bg-gray-200 border-none rounded-full w-8 h-8 flex items-center justify-center cursor-pointer text-gray-600 hover:text-gray-800 transition-all duration-300'
                            >
                                <FaTimes />
                            </button>
                        </div>

                        
                        {cartData.length === 0 ? (
                            <div className='text-center py-8'>
                                <div className='text-4xl text-gray-300 mb-3'>🛒</div>
                                <p className='text-lg text-gray-500 mb-1'>The Cart Is Empty</p>
                                <p className='text-sm text-gray-400'>Add Some Products To Start Shopping</p>
                                {!currentUser && (
                                    <p className='text-sm text-orange-500 mt-2 font-medium'>
                                        Plz Login To Complete Your Order :)
                                    </p>
                                )}
                            </div>
                        ) : (
                            <div className='space-y-3'>
                                {cartData.map((item, index) => (
                                    <div key={index} className='flex items-center gap-3 p-3 border border-gray-200 rounded-lg'>
                                
                                        <div className='w-16 h-16 rounded-lg overflow-hidden flex-shrink-0'>
                                            <img 
                                                src={item.image} 
                                                alt={item.title}
                                                className='w-full h-full object-cover'
                                            />
                                        </div>

                                        
                                        <div className='flex-1 min-w-0'>
                                            <h3 className='font-medium text-gray-800 text-sm mb-1 truncate'>{item.title}</h3>
                                            <p className='text-sm font-bold text-orange-500'>${item.price.toFixed(2)}</p>
                                        </div>

                                    
                                        <div className='flex items-center gap-1'>
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.amount - 1)}
                                                className='w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors duration-300'
                                            >
                                                <FaMinus className='text-xs' />
                                            </button>
                                            <span className='w-6 text-center text-sm font-semibold'>{item.amount}</span>
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.amount + 1)}
                                                className='w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors duration-300'
                                            >
                                                <FaPlus className='text-xs' />
                                            </button>
                                        </div>

                                        
                                        <button 
                                            onClick={() => removeFromCart(item.id)}
                                            className='w-6 h-6 rounded-full bg-red-100 hover:bg-red-200 flex items-center justify-center text-red-600 hover:text-red-800 transition-colors duration-300'
                                        >
                                            <FaTrash className='text-xs' />
                                        </button>
                                    </div>
                                ))}

                                
                                <div className='border-t border-gray-200 pt-3 mt-4'>
                                    <div className='flex justify-between items-center'>
                                        <span className='text-lg font-bold text-gray-800'>Total:</span>
                                        <span className='text-xl font-bold text-orange-500'>${calculateTotal().toFixed(2)}</span>
                                    </div>
                                </div>

                                
                                <button 
                                    onClick={handleCheckout}
                                    className='w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors duration-300 mt-4'
                                >
                                    {currentUser ? 'Complete Order' : 'Login First'}
                                </button>
                            </div>
                        )}
                    </div>
                </motion.div>
            </AnimatePresence>

            
            <AnimatePresence>
                <motion.div
                    variants={{
                        hidden: { opacity: 0, visibility: 'hidden' },
                        visible: { opacity: 1, visibility: 'visible' }
                    }}
                    exit={{ opacity: 0, visibility: 'hidden' }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    initial='hidden'
                    animate='visible'
                    className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 z-[9998] backdrop-blur-sm"
                    onClick={onClose}
                ></motion.div>
            </AnimatePresence>
        </>
    )
}

export default SimpleCartModal

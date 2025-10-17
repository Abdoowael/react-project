import { createContext, useState, useEffect} from "react";
import { showWarning } from "../common/alerts";
export const cartcontext = createContext()



export const CartcontextProvider = ({children})=>{

    const [cartData , setCartData]=useState(() => {
        
        const savedCart = localStorage.getItem('cartData')
        return savedCart ? JSON.parse(savedCart) : []
    })
    const addToCart = (payload , quantity)=>{

        const FindedProduct=cartData.find(el=>el.id===payload.id)

        
        if (!payload?.stock || payload.stock <= 0) {
            showWarning('Out of stock', 'هذا المنتج غير متوفر حالياً')
            return
        }

        
        if (!FindedProduct) {
            if (quantity > payload.stock) {
                showWarning('Limit reached', 'لقد وصلت إلى الحد الأقصى للكمية المتاحة لهذا المنتج')
                return
            }
            setCartData([...cartData , {...payload , amount : quantity}])
            return
        }

        
        const nextAmount = FindedProduct.amount + quantity
        if (nextAmount <= FindedProduct.stock) {
            FindedProduct.amount = nextAmount
            setCartData([...cartData])
        } else {
            showWarning('Limit reached', 'لقد وصلت إلى الحد الأقصى للكمية المتاحة لهذا المنتج')
        }

    }

    const removeFromCart = (productId) => {
        setCartData(cartData.filter(item => item.id !== productId))
    }

    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(productId)
            return
        }
        
        setCartData(cartData.map(item => 
            item.id === productId 
                ? { ...item, amount: newQuantity }
                : item
        ))
    }

    const clearCart = () => {
        setCartData([])
    }

    
    useEffect(() => {
        localStorage.setItem('cartData', JSON.stringify(cartData))
    }, [cartData])
   
       return <cartcontext.Provider value={{
            cartData , 
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart
            
        }}>
            {children}
        </cartcontext.Provider>
}
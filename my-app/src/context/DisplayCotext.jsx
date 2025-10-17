import { createContext, useContext, useEffect, useState } from "react";
import axios from 'axios'

export const displayContext = createContext()



export const DisplayContextProvider = ({children})=>{
    const Api='http://localhost:3001/products'
    const [productData , setproductData] = useState([])

    const getproductData = async()=>{
        const {data} =await axios.get(Api)
        setproductData(data)
    }

    useEffect(()=>{
            getproductData()
    } , [])
       return <displayContext.Provider value={{

            productData
        }}>
            {children}
        </displayContext.Provider>
}
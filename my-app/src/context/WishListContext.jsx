import { useContext, useState } from "react"
import { createContext } from "react"
import { authcontext } from "./Authcontext"
import axios from "axios"


export const wishList = createContext()



export const WishListProvider = ({children})=>{

    const [productsId , setProductsId] = useState([])
    const [records , setRecords] =useState([])
    const {currentUser} = useContext(authcontext)

    const wishListUrl ="http://localhost:3001/Wishlist"
    const ProductsUrl ="http://localhost:3001/products"





    // const actionlikeOrNotLike= async (id)=>{

    //     const IsExectedData = await axios.get(`${wishListUrl}?userId=${currentUser.id}&productId=${id}`)
    //     if (IsExectedData.data.length===0) {
    //         await axios.post(wishListUrl , {
    //             userId :currentUser?.id ,
    //             productId : id
    //         })
    //         setProductsId([...productsId,id])
    //     }else{
    //         await axios.delete(`${wishListUrl}/${IsExectedData.data[0].id}`)

    //         const FilterdProduct= productsId.filter(e => e!=id)

    //         const FilterdRec=records.filter(e => e.id !==id)

    //         setProductsId(FilterdProduct)
    //         setRecords(FilterdRec)
    //     }
    
    // }
    const actionlikeOrNotLike = async (id) => {
  try {
    const IsExectedData = await axios.get(`${wishListUrl}?userId=${currentUser?.id}&productId=${id}`);

    if (IsExectedData.data.length === 0) {
      console.log(true);
      
      await axios.post(wishListUrl, {
          userId: currentUser?.id,
          productId: id
        })
        setProductsId([...productsId, id])
      } else {
      console.log(false);
      await axios.delete(`${wishListUrl}/${IsExectedData.data[0].id}`)
      const FilterdProduct = productsId.filter(el => el != id);
      const FilterdRec = records.filter(el => el.id !== id);
      setProductsId(FilterdProduct);
      setRecords(FilterdRec);
    }
  } catch (err) {
    console.error("Wishlist error:", err);
  }
};




    const actionOnGetProducts =async (ProductState)=>{
        const isUserData = await axios.get(`${wishListUrl}?userId=${currentUser?.id}`)

        if (isUserData.data.length) {

          if (ProductState==='getProductId') {
            
            const concatenateProduct=isUserData.data.map(el=>el.productId)
            setProductsId(concatenateProduct)
          }else{
            const  concatenateProductFullData = isUserData.data.map(el => `id=${el.productId}`).join('&')

            const {data} = await axios.get(`${ProductsUrl}?${concatenateProductFullData}`)

            setRecords(data)

            
            
            
            
          }
        }
    }

    const  cleanUpDataWhenSightOut=()=>{
        setProductsId([])
        setRecords([])
    }
 
       return <wishList.Provider value={{
            actionlikeOrNotLike ,
            actionOnGetProducts ,
            cleanUpDataWhenSightOut,
            productsId ,
            records
            
        }}>
            {children}
        </wishList.Provider>
}
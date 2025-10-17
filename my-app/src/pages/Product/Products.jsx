import { useContext } from 'react'
import Product from '../../component/Product/Product' ; 
import './Product.css' ;
import { displayContext } from '../../context/DisplayCotext';
import Data from '../../component/Product/data';
import { wishList } from '../../context/WishListContext';
import { authcontext } from '../../context/Authcontext';
import { cartcontext } from '../../context/CartContext';


function Products() {
  
  
  const {productData} =useContext(displayContext)
  const {productsId} = useContext(wishList)
  const {currentUser} =useContext(authcontext)
  


  const productFullData=productData.map(value =>({
    ...value , 
    isLiked : productsId.includes(value.id) ,
    isAuth : currentUser?.id? true : false
  }))
  
   return (
      <div className="Products">
        
        <Data/>

          <div className="container mx-auto px-4 flex ">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-center">
             {

               productFullData.map((value, index) => (
                 <Product value={value} key={index} />
                ))
              }
              
            </div>
          </div>

</div>
    )
}

export default Products
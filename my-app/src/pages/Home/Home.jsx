import Blogs from '../../component/Blogs/Blogs'
import Discover from '../../component/Discover/Discover'
import Header from '../../component/Header/Header'
import Mens from '../../component/mens/mens'
import Data from '../../component/Product/data'
import Product from '../../component/Product/Product'
import Womens from '../../component/Womens/Womens'
import { authcontext } from '../../context/Authcontext'
import { displayContext } from '../../context/DisplayCotext'
import { wishList } from '../../context/WishListContext'
import Products from '../Product/Products'
import './Home.css'
import { useContext } from 'react'

function Home() {
    const {productData} =useContext(displayContext)
    const {productsId} = useContext(wishList)
      const {currentUser} =useContext(authcontext)
  
  return (
    <div className="Home">
        <Header/>
        <Products/>
        <Womens/>
        <Discover/>
        <Mens/>
        <Blogs/>
        
    </div>
  )
}

export default Home
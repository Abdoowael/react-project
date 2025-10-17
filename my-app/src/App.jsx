import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import './index.css'
import { lazy, Suspense } from 'react'
import Lottiehandel from './common/lottie'
import Product from './pages/Product/Products'


const Profile=lazy(()=> import('./component/Profile/Profile'))
const Wishlist=lazy(()=> import('./pages/Wishlist/Wishlist'))
const Layout=lazy(()=> import('./common/Layout/Layout'))
const Home=lazy(()=> import('./pages/Home/Home'))
const Login=lazy(()=> import('./pages/Aouth/login'))
const Register=lazy(()=> import('./pages/Aouth/Register'))



function App() {
  
  const router=createBrowserRouter([
    {
      path:'',
      element: <Suspense fallback={<Lottiehandel status='main' />}>
        <Layout/>
      </Suspense>,
      children:[
        {path:'/' , element:<Suspense fallback={<Lottiehandel status='page' />}>
          <Home/>
        </Suspense> } ,
        {path:'/register' , element:<Suspense fallback={<Lottiehandel status='page' />}>
          <Register/>
        </Suspense> } ,
        {path:'/login' , element:<Suspense fallback={<Lottiehandel status='page' />}>
          <Login/>
        </Suspense> } ,
        {path:'/products' , element:<Suspense fallback={<Lottiehandel status='page' />}>
          <Product/>
        </Suspense> } ,
        {path:'/Profile' , element:<Suspense fallback={<Lottiehandel status='page' />}>
          <Profile/>
        </Suspense> } ,
        {path:'/Wishlist' , element:<Suspense fallback={<Lottiehandel status='page' />}>
          <Wishlist/>
        </Suspense> } ,


      ] , errorElement:<Lottiehandel status='error'/>
      
    } 
  ])
  return <RouterProvider router={router}/>
    
  
}

export default App
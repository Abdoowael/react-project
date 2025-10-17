
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import 'swiper/css'
import 'swiper/swiper-bundle.css'
import { AuthcontextProvider } from './context/Authcontext.jsx'
import { DisplayContextProvider } from './context/DisplayCotext.jsx'
import { WishListProvider } from './context/WishListContext.jsx'
import { CartcontextProvider } from './context/CartContext.jsx'
// import '@fortawesome/fontawesome-free/css/all.min.css'
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.min.js';





createRoot(document.getElementById('root')).render(
  <DisplayContextProvider>

  <AuthcontextProvider>
    <WishListProvider>
      <CartcontextProvider>

         <App/>
      </CartcontextProvider>

    </WishListProvider>
  </AuthcontextProvider>
   </DisplayContextProvider>
)

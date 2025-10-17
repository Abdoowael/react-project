import './Discover.css'
import img2 from '../../assets/img/classic-watch (1).webp'
import img3 from '../../assets/img/couple-watch.webp'
import img4 from '../../assets/img/sporty.jpg'
import img5 from '../../assets/img/minimal-watch.jpg'
import img6 from '../../assets/img/bold-watch.webp'
import { TbTruckDelivery } from "react-icons/tb";
import { FaMoneyBill } from "react-icons/fa";
import { PiPhoneCall } from "react-icons/pi";
import { LiaApplePay } from "react-icons/lia";







import {Swiper ,SwiperSlide} from 'swiper/react';
import {Autoplay , EffectFade , Navigation } from 'swiper/modules'


function Discover() {
  return (
    <div className="Discover ">
          <div className='flex flex-col items-center justify-center gap-2 mt-15'>
            <b className='font-bold text-4xl'> Discover Your Style</b>
            <span className=' '>From classic timepieces for him to elegant styles for her</span>
          </div >
      <div className="slide relative">
        <Swiper
         
          spaceBetween={0}
          modules={[Autoplay , EffectFade ,Navigation ]}
          autoplay={{
            delay:5000,
            pauseOnMouseEnter:true,
            
          }}
          slidesPerView={1}
          
          // navigation={true}
        
          loop={true}
          breakpoints={{
    640: { 
      slidesPerView: 1,
      // spaceBetween: 10,
    },
    768: {
      slidesPerView: 2,
      // spaceBetween: 20,
    },
    1024: { 
      slidesPerView: 3,
      // spaceBetween: 30,
    },
    1280: {
      slidesPerView: 4,
      // spaceBetween: 40,
    },
  }}
        >
          


        <SwiperSlide>
        <div className='  relative '>

        <img className='w-90 mt-5' src={img2}/>
          <button className=' absolute  top-[50%] start-20  translate-y-[200%] bg-white  px-10 py-5 rounded-4xl '>Luxe And Classy</button>
        </div>

        </SwiperSlide>
        <SwiperSlide>
        <div className='  relative '>

        <img className='w-90 mt-5' src={img3}/>
          <button className=' absolute  top-[50%] start-20  translate-y-[200%] bg-white  px-10 py-5 rounded-4xl '>Luxe And Classy</button>
        </div>

        </SwiperSlide>
        <SwiperSlide>
        <div className='  relative '>

        <img className='w-90 mt-5 ' src={img4}/>
          <button className=' absolute  top-[50%] start-20  translate-y-[200%] bg-white  px-10 py-5 rounded-4xl '>Luxe And Classy</button>
        </div>

        </SwiperSlide>
        <SwiperSlide>
        <div className='  relative '>

        <img className='w-90 mt-5' src={img5}/>
          <button className=' absolute  top-[50%] start-20  translate-y-[200%] bg-white  px-10 py-5 rounded-4xl '>Luxe And Classy</button>
        </div>

        </SwiperSlide>
        <SwiperSlide>
        <div className='  relative '>

        <img className='w-90 mt-5' src={img6}/>
          <button className=' absolute  top-[50%] start-20  translate-y-[200%] bg-white  px-10 py-5 rounded-4xl '>Luxe And Classy</button>
        </div>

        </SwiperSlide>
        
        </Swiper>


        
      </div>
       <div className=' grid  lg:grid-cols-4 sm:grid-cols-2  gap-6 mt-20 px-15 items-center justify-center'>

        <div className="card flex flex-col items-center justify-center gap-2.5">
          <TbTruckDelivery className='text-5xl '/>

           <b>FREE SHIPPING & RETURN</b>
           <p className='  '>Free shipping on all US orders</p>
        </div>
        <div className="card flex flex-col items-center justify-center gap-2.5">
          <FaMoneyBill className='text-5xl '/>

           <b>FREE SHIPPING & RETURN</b>
           <p className='  '>Free shipping on all US orders</p>
        </div>
        <div className="card flex flex-col items-center justify-center gap-2.5">
          <PiPhoneCall className='text-5xl '/>

           <b>FREE SHIPPING & RETURN</b>
           <p className='  '>Free shipping on all US orders</p>
        </div>
        <div className="card flex flex-col items-center justify-center gap-2.5">
          <LiaApplePay className='text-5xl '/>

           <b>FREE SHIPPING & RETURN</b>
           <p className='  '>Free shipping on all US orders</p>
        </div>
        

       </div>
    </div>

    
  )
}

export default Discover
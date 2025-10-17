import './Blogs.css'
import img10 from '../../assets/img/watch-allure_09095775-0677-4439-9120-d608dcf15b26_1200x.webp'
import img11 from '../../assets/img/Watches-matter_1200x.webp'
import img12 from '../../assets/img/top-10-watch_1a17cb77-03f9-4619-bcef-875589d3b462_1200x.webp'



import {Swiper ,SwiperSlide} from 'swiper/react';
import {Autoplay , EffectFade , Navigation } from 'swiper/modules'

function Blogs() {
  return (
    <div className="Blogs mt-20 mb-20">
      <div className='flex items-center justify-center'>
        <b className='text-3xl'>Latest from our blogs</b>
      </div>
        <div className="sli mt-15">
          <Swiper
          
          spaceBetween={10}
          modules={[Autoplay , EffectFade ,Navigation ]}
          autoplay={{
            delay:5000,
            pauseOnMouseEnter:true,
            
          }}
          slidesPerView={3}
          // navigation={true}
        
          loop={true}
                breakpoints={{
                  100:{

                    slidesPerView: 1,
                  },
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
      slidesPerView: 3,
      // spaceBetween: 40,
    },
  }}
        
          
          
          >
        <SwiperSlide>

        <div className="cardd">
          <img className='rounded-xl' src={img12} />
          <b className='font-bold lg:text-2xl md:text-xl sm:text-xs'>The Allure of Watches: More Than Just Timekeeping</b>
          <p className=' opacity-[0.4]'>August 05, 2025</p>
        </div>
        </SwiperSlide>
        <SwiperSlide>

        <div className="cardd">
          <img className='rounded-xl' src={img10} />
          <b className='font-bold  lg:text-2xl md:text-xl sm:text-xs'>The Allure of Watches: More Than Just Timekeeping</b>
          <p className=' opacity-[0.4]'>August 05, 2025</p>
        </div>
        </SwiperSlide>
        <SwiperSlide>

        <div className="cardd">
          <img className='rounded-xl' src={img12} />
          <b className='font-bold  lg:text-2xl md:text-xl sm:text-xs'>The Allure of Watches: More Than Just Timekeeping</b>
          <p className=' opacity-[0.4]'>August 05, 2025</p>
        </div>
        </SwiperSlide>
        <SwiperSlide>

        <div className="cardd">
          <img className='rounded-xl' src={img11} />
          <b className='font-bold  lg:text-2xl md:text-xl sm:text-xs'>The Allure of Watches: More Than Just Timekeeping</b>
          <p className=' opacity-[0.4]'>August 05, 2025</p>
        </div>
        </SwiperSlide>
        
          </Swiper>
        </div>
    </div>
  )
}

export default Blogs
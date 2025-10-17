import './Header.css'
import slide1 from '../../assets/img/watch-slide1_2000x.jpg'
import slide2 from '../../assets/img/watch-slide3_2000x.jpg'
import {Swiper ,SwiperSlide} from 'swiper/react';
import {Autoplay , EffectFade , Navigation} from 'swiper/modules'
import 'swiper/css'
import {motion , AnimatePresence} from 'framer-motion'
import { FaChevronRight } from "react-icons/fa6";
import { FaChevronLeft } from "react-icons/fa6";
import { useState } from 'react';
import Marquee from 'react-fast-marquee'



function Header() {
  const [activeSlide , SetActiveSlide]=useState(0)
  return (
    <div className="Header">
        <div className="slider  relative">
          <Swiper
          effect='fade'
          spaceBetween={10}
          modules={[Autoplay , EffectFade , Navigation]}
          autoplay={{
            delay:5000,
            pauseOnMouseEnter:true,
          }}
          navigation={{
            nextEl:'.negt' ,
            prevEl:'.prgv'
          }}
        
          loop={true}
          onSlideChange={Swiper => SetActiveSlide(Swiper.realIndex) }

          >
            <SwiperSlide>

            <div className='relative'>
              <img className='w-[100%]' src={slide1} />
              <AnimatePresence>
              {activeSlide==0 && 
              
              <motion.div

      variants={{
        hidden: {opacity:0 , scale:0.5} ,
        visible:{opacity:1 , scale:1}
      }}
      exit={{opacity:0 , scale:0.5}}
      transition={{duration:0.5, ease:'anticipate'}}
                      initial='hidden'
                animate='visible'


               className='absolute start-20 top-[50%] translate-y-[-50%] bg-white w-[450px] py-13 px-10 rounded-2xl flex flex-col gap-3 items-center '>
                <p className='font-semibold text-5xl text-center '>Crafted With excellence</p>
                <p className='opacity-75 text-center text-[14px]'>Set the tone with our range of handcrafted yet affordably luxurious timepieces.</p>
                <button className='py-3 px-6 cursor-pointer hover:opacity-80 bg-black text-white text-[12px] rounded-3xl'>Shop Now</button>
              </motion.div>
              }

              </AnimatePresence>
        

            </div>
            </SwiperSlide>
            <SwiperSlide>

            <div className='relative'>
              <img className='w-[100%]' src={slide2} />
                <AnimatePresence>
                {activeSlide==1 &&
                
              <motion.div 
              
      variants={{
        hidden: {opacity:0 , scale:0.5} ,
        visible:{opacity:1 , scale:1}
      }}
      exit={{opacity:0 , scale:0.5}}
      transition={{duration:0.5, ease:'anticipate'}}
       initial='hidden'
      animate='visible'
              
              
              
              className='absolute start-20 top-[50%] translate-y-[-50%] text-white py-13 px-10 rounded-2xl flex flex-col gap-3 items-center '>
                <p className='text-white'>TIMEX OUTLET</p>
                <p className='font-semibold text-6xl/tight text-center text-white  '>FINAL 24 HOURS 
                  <br />
                   TO GET 50% OFF
                </p>
                <p className='opacity-75 text-center text-[14px] text-white'>A Sophisticated And Attractive Shopify Theme.</p>
                <button className='py-3 px-6 cursor-pointer hover:bg-white hover:text-black  font-bold transition    border border-white text-white text-[12px] rounded-3xl'>Shop Now</button>

              </motion.div>
                }
                </AnimatePresence>
            </div>
            </SwiperSlide>

          </Swiper>


          <button className='w-12 h-12 rounded text-xl bg-white flex justify-center items-center z-50  absolute start-5 top-[50%]
           translate-y-[-50%] cursor-pointer prgv'><FaChevronLeft/></button>
          <button className='w-12 h-12 rounded text-xl bg-white flex justify-center items-center z-50  absolute end-5 top-[50%]
           translate-y-[-50%] cursor-pointer negt'><FaChevronRight/></button>
          </div>



          <Marquee
          gradient={false} 
          speed={50}
          
          >
            <div className='flex gap-19 bg-gray-100 p-5'>

            <span className=' font-bold text-xl '>🔥I am Belle – Fashion and Clothing Premium Shopify Theme</span>
                <span className=' font-bold text-xl '>Mobile-Optimized 💎 Premium Design⚡ Fast Loading</span>
                <span className=' font-bold text-xl '>✨ Launch your store now with Belle </span>
                <span className=' font-bold text-xl '>❤️My exceptional design sets me apart from the crowd.</span>
            </div>
           


          </Marquee>

        </div>
    
  )
}

export default Header
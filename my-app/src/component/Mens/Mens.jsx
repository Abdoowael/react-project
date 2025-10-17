import './Mens.css'
import img7 from '../../assets/img/men-watch.jpg'
import Tilt from 'react-parallax-tilt'
function Mens() {
  return (
    <div className="Mens mt-17">
          <div className='flex items-center justify-center gap-30 men'>
                  <div className='flex flex-col gap-5 w-100 items-start'>
                  <span className='  opacity-[0.7]'>Men’s Watches</span>
                  <b className='font-bold w-90 text-3xl'>Craftsmanship, Utility, and Statement</b>
                  <p className=' opacity-[0.7]'>Featuring cutting-edge new arrivals and enduring classics that blend style, precision, and craftsmanship.

</p>
                  <button className='bg-black text-white py-3 px-7 hover:bg-cyan-600  transition font-semibold  uppercase rounded-4xl'>Shop Now</button>
                  </div>
                  <div>
                    <Tilt 
                    glareEnable={true}
                    glareMaxOpacity={0.4}
                    glareColor='#ffffff'
                    glarePosition='top'
                    glareBorderRadius='12px'

                    scale={1.08}
                    // transitionSpeed={400}
                    tiltMaxAngleX={15}
                    tiltMaxAngleY={15}
                    
                    >
                      
                  <img className=' rounded-4xl' src={img7} />
                    </Tilt>
                  </div>
                </div>
                
    </div>
    
  )
}

export default Mens
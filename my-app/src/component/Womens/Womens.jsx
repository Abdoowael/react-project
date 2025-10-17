import './Womens.css'
import img1 from '../../assets/img/design-for-her.jpg'
import Tilt from 'react-parallax-tilt'
function Womens() {
  return (
    <div className="Womens mt-16">

        <div className='flex items-center justify-center gap-30 women'>
          <div>
            <Tilt 
            
            glareEnable={true}
            glareMaxOpacity={0.5}
            glareColor='white'
            glarePosition='all (top , right ,bottom,left,all)'
            scale={1.05}
            transitionSpeed={250}
            
            >

          <img className=' rounded-4xl' src={img1} />
            </Tilt>
          </div>
          <div className='flex flex-col gap-5 w-100 items-start'>
          <span className='  opacity-[0.7]'>Women’s Watches</span>
          <b className='font-bold w-100 text-3xl'>Blend of Elegance, Style, and Precision</b>
          <p className=' opacity-[0.7]'>Whether you're dressing up for a formal event or accessorizing your everyday outfit, the right watch can complete your look with grace</p>
          <button className='bg-black text-white py-3 px-7 hover:bg-cyan-600  transition font-semibold  uppercase rounded-4xl'>Shop Now</button>
          </div>
        </div>
    </div>
  )
}

export default Womens
import Lottie from "lottie-react"
import main from '../assets/lottifiles/Loading sand clock.json'
import lay from '../assets/lottifiles/Loading Animation Bored Hand (1).json'
import error from '../assets/lottifiles/Error animation.json'
import { Link } from "react-router-dom"
function lottie( {status}) {

    switch (status){
        case 'main':
            return(

                
                
                <div className='h-[100vh] flex items-center flex-col justify-center'>
                <Lottie animationData={main} className='w-[30%]'/>
                <p className="text-2xl font-black " > starting your project...</p>
            </div>
            ) 
            
            
            case'page':
            return (

                
                
                <div className='h-[100vh] flex items-center flex-col justify-center'>
                <Lottie animationData={lay} className='w-[30%]'/>
                <p className="text-2xl font-black " > Loading your page plz wait</p>
            </div>
            )
            
            default:
            return (

                
                
                <div className='h-[100vh] flex items-center flex-col  justify-center'>
                <div className="flex items-center">

                <Lottie animationData={error} className='w-[60%]'/>
                <div className="flex items-center">
                <p className="text-red-600 text-4xl"> 404</p>
                <p className="text-2xl font-black text-red" > Not found page :(</p>

                </div>
                </div>
                <Link className="text-blue-600" to={''}> what about Going Back To Safty Mode..</Link>

            </div>
            )
            
            
  
    }
  
}

export default lottie
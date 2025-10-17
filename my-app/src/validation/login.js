import  {z} from 'zod'
const loginchema=z.object({
            email :z.string().min(1 , {message :'Email Is Required'}).email({message : 'This Email is Not Valid '}) ,
            password : z.string().min(1 , {message : 'Pasword Is Required'})
        

})




export default loginchema
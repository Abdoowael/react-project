import  {z} from 'zod'
const registerSchema=z.object({
    firstName : z.string().min(1 , {message : 'First Name Is Required'}) ,
    lastName : z.string().min(1 , {message : 'LastName Is Required'}) ,
    phone : z.string().min(1 , {message : 'phone Number Is Required'} ) 
    
            .regex(/^01[0-25][0-9]{8}$/ , {message : 'Invalid Number : Number Should Be Like That 01234567890'}) ,

            email :z.string().min(1 , {message :'Email Is Required'}).email({message : 'This Email is Not Valid '}) ,
            password : z.string().min(1 , {message : 'Pasword Is Required'})
            .min(5 , {message : 'Password Should Be More or Equal than 5'})
            .regex( /.*[!@#$%^&*()_+{}|[\]\\:";'<>?,./].*/ , {message : 'You Should Enter One Special charckter or More'})
            .regex(/[0-9]{3}/ , {message : 'You Should Enter 3 Numbers at Least'}) ,
            confirmPassword : z.string().min(1 , {message : 'Confirm Your Pasword Is Required'})

}).refine(messi=>messi.password===messi.confirmPassword , {message : 'Password is Not Matching!!' , path : ['confirmPassword']})




export default registerSchema
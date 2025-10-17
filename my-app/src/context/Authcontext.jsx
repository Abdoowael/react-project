import { createContext, useEffect, useState } from "react";

import { auth, db  } from "../firebase/firebaes";
import {createUserWithEmailAndPassword , onAuthStateChanged, signInWithEmailAndPassword ,signOut, updateProfile } from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";



export const authcontext=createContext()


export const AuthcontextProvider=({children})=>{

    const [isloading ,setisloading] =useState(false)
    const [currentUser , setCurrentUser]= useState(null)
    const [isloadingDataUser,setisloadingDataUser] = useState(true)

    const registerhaderal= async(data)=>{
        const { email , password , firstName , lastName , phone}=data

        try {
            setisloading(true)
            const userdata=await createUserWithEmailAndPassword(auth , email , password)
            // Ensure Firebase auth profile has a displayName for immediate UI usage
            const fullName = [firstName, lastName].filter(Boolean).join(' ').trim()
            if (fullName) {
                try { await updateProfile(userdata.user, { displayName: fullName }) } catch (_) {}
            }
            await setDoc(doc(db , 'users' , userdata.user.uid) , {
                        id:userdata.user.uid ,
                        firstName ,
                        lastName , 
                        phone ,
                        email ,
                        createdAt: new Date()

            })

            return{ success :true }
        } catch (error) {
            
            return{ success : false , message : error.message }
            
        }finally{setisloading(false)}


    }



      const loginhaderal= async(data)=>{
        const { email , password }=data

        try {
            setisloading(true)
            await signInWithEmailAndPassword(auth , email , password)


            return{ success :true }
        } catch (error) {
            
            return{ success : false , message : error.message }
            
        }finally{setisloading(false)}


    }

    const fetchUserData= async(id)=>{
        try {
            const userRef = doc(db , 'users' , id)
            const userData = await getDoc(userRef)
            if (userData.exists()) {
                setCurrentUser(userData.data())
                return
            }
            
            const authUser = auth.currentUser
            const firstName = authUser?.displayName?.split(' ')?.[0] || null
            const lastName = authUser?.displayName?.split(' ')?.slice(1)?.join(' ') || null
            const minimalDoc = {
                id,
                email: authUser?.email || null,
                firstName,
                lastName,
                phone: null,
                createdAt: serverTimestamp()
            }
            await setDoc(userRef, minimalDoc, { merge: true })
            setCurrentUser(minimalDoc)
            return
        } catch (error) {
            
            console.error('fetchUserData error:', error)
            
            const authUser = auth.currentUser
            const minimal = {
                id,
                email: authUser?.email || null,
                firstName: authUser?.displayName?.split(' ')?.[0] || null,
                lastName: authUser?.displayName?.split(' ')?.slice(1)?.join(' ') || null
            }
            setCurrentUser(minimal)
        }
    }


const logout =async()=>{
    await signOut(auth)
    setCurrentUser(null)
}


    useEffect(()=>{
        const rec = onAuthStateChanged(auth , async(data)=>{
            try {
                if (data) {
                    await fetchUserData(data.uid)
                } else {
                    setCurrentUser(null)
                }
            } catch (error) {
                console.error('onAuthStateChanged error:', error)
                setCurrentUser(null)
            } finally {
                setisloadingDataUser(false)
            }
        })



        return()=>rec()
    } , [])





   return <authcontext.Provider value={{
    registerhaderal ,
    loginhaderal ,
    isloading , 
    currentUser,
    isloadingDataUser,
    logout

    }}>
            {children}
    </authcontext.Provider>
}
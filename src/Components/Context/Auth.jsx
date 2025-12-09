import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { createContext, useContext, useState } from "react";
import { auth } from "../Firebase/Firebase";

const AuthContext=createContext(null);
 export const UserAuth=()=>useContext(AuthContext)

  export const AuthProvider=({children})=>{
    const [user,setUser]=useState(null);
    useEffect(()=>{
        const unsubscribe=onAuthStateChanged(auth,(curr)=>{
            setUser(curr);
        });
        return()=>unsubscribe();
    },[]);
    return(
        <AuthContext.Provider value={{user}}>
            {children}
        </AuthContext.Provider>
    )
}


export{
auth
}

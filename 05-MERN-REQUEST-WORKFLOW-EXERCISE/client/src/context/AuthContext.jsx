import React,{createContext,useContext,useEffect,useState} from "react";
import {me,login as loginCall,logout as logoutCall} from "../api/authApi";
import {authEvents} from "../api/authEvents";
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [user,setUser]=useState(null);const [status,setStatus]=useState("loading");const [notice,setNotice]=useState("");
 useEffect(()=>{me(true).then(r=>{setUser(r.data.data);setStatus("authenticated");}).catch(e=>{setUser(null);setStatus("guest");if(e.response?.status!==401)setNotice("Cannot reach the server. Please try again.");});},[]);
 useEffect(()=>{authEvents.onUnauthorized=()=>{setUser(null);setStatus("guest");setNotice("Session expired. Please log in again.");};},[]);
 async function signIn(body){const r=await loginCall(body);setUser(r.data.data);setStatus("authenticated");return r;}
 async function signOut(){try{await logoutCall();}finally{setUser(null);setStatus("guest");}}
 return <AuthContext.Provider value={{user,status,notice,setNotice,signIn,signOut,setUser,setStatus}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);

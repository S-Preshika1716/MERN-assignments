import React,{useState} from "react";import {useNavigate,Link} from "react-router";import {useAuth} from "../context/AuthContext";import {me} from "../api/authApi";
export default function DashboardPage(){const {user,signOut,setUser}=useAuth();const nav=useNavigate();const [message,setMessage]=useState("");
 async function reload(){try{const r=await me();setUser(r.data.data);setMessage("Profile refreshed.");}catch(e){setMessage(e.response?.data?.message||"Cannot reach the server. Please try again.");}}
 async function logout(){await signOut();nav("/login",{replace:true});}
 return <main><h1>{user?.role==="ADMIN"?"Admin Dashboard":"Customer Dashboard"}</h1><p>{user?.name}</p><p>{user?.email}</p><p>{user?.age}</p><p>{user?.role}</p><Link to="/requests">Requests</Link><p>{message}</p><button onClick={reload}>Reload profile</button><button onClick={logout}>Logout</button></main>}

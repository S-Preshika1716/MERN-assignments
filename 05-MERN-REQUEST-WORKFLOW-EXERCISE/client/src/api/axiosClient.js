import axios from "axios";
import { authEvents } from "./authEvents";
const api=axios.create({baseURL:"/api",withCredentials:true});
api.interceptors.response.use(r=>r,err=>{
 const status=err.response?.status;
 const url=err.config?.url||"";
 const skip=["/auth/login","/auth/register","/auth/logout"].some(x=>url.includes(x)) || err.config?.skipAuthRedirect;
 if(status===401&&!skip)authEvents.onUnauthorized?.();
 return Promise.reject(err);
});
export default api;

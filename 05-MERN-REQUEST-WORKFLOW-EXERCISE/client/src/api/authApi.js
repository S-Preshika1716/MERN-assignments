import api from "./axiosClient";
export const register=(body)=>api.post("/auth/register",body);
export const login=(body)=>api.post("/auth/login",body);
export const me=(initial=false)=>api.get("/auth/me",{skipAuthRedirect:initial});
export const logout=()=>api.post("/auth/logout");

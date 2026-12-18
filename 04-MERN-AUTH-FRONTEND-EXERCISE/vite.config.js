import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
const BACKEND = "http://localhost:5000"; // Exercise 4: replace with your Render URL if using remote backend
export default defineConfig({ plugins:[react()], server:{proxy:{"/api":{target:BACKEND,changeOrigin:true}}} });

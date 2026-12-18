import React from "react";import {Routes,Route,Navigate} from "react-router";import {ProtectedRoute,PublicOnlyRoute} from "./components/Guards";
import {RegisterPage,LoginPage} from "./pages/AuthPages";import DashboardPage from "./pages/DashboardPage";import {NotAllowed,NotFound} from "./pages/OtherPages";

export default function App(){return <Routes><Route path="/" element={<Navigate to="/dashboard" replace/>}/><Route element={<PublicOnlyRoute/>}><Route path="/register" element={<RegisterPage/>}/><Route path="/login" element={<LoginPage/>}/></Route><Route element={<ProtectedRoute/>}><Route path="/dashboard" element={<DashboardPage/>}/><Route path="/not-allowed" element={<NotAllowed/>}/></Route><Route path="*" element={<NotFound/>}/></Routes>}

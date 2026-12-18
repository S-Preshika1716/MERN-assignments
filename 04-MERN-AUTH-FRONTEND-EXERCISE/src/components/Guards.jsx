import React from "react";import {Navigate,Outlet} from "react-router";import {useAuth} from "../context/AuthContext";
export function ProtectedRoute(){const {status}=useAuth();if(status==="loading")return <p>Checking session...</p>;return status==="authenticated"?<Outlet/>:<Navigate to="/login" replace/>;}
export function PublicOnlyRoute(){const {status}=useAuth();if(status==="loading")return <p>Checking session...</p>;return status==="authenticated"?<Navigate to="/dashboard" replace/>:<Outlet/>;}
export function RoleRoute({role}){const {user}=useAuth();return user?.role===role?<Outlet/>:<Navigate to="/not-allowed" replace/>;}

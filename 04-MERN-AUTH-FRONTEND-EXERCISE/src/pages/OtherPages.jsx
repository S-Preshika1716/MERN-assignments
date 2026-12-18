import React from "react";import {Link} from "react-router";
export function NotAllowed(){return <main><h1>Not allowed</h1><Link to="/">Home</Link></main>}
export function NotFound(){return <main><h1>Page not found</h1><Link to="/">Home</Link></main>}

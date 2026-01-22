import React from 'react'
import { Navigate } from 'react-router-dom';

function ProtectedRoutes({children}) {
    let loginuser=JSON.parse(localStorage.getItem("user_details"));
    if(loginuser==null){
        console.log(loginuser)
        return <Navigate to="/Login"/>
    }else{
        return children;
    }

}

export default ProtectedRoutes
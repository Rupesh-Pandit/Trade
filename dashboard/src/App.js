import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import axios from 'axios'

function App() {

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const verifyUser = async()=>{
            try{
                const response = await axios.get(
                  `${process.env.REACT_APP_API_URL}/api/auth/verify`,
                  {
                      withCredentials:true,
                  }
                );

                if(response.data.success){
                    setIsAuthenticated(true);
                }
            }  catch(err){
                window.location.replace(`${process.env.REACT_APP_FRONTEND_URL}/login`);
            } finally{
               setLoading(false)
            }
        }
        verifyUser();
    }, [])

    if(loading){
        return <p>Checking authenticaion...</p>
    } 

    if(!isAuthenticated){
        return null;
    }
    return ( <div>
        {/*  Your existing dashboard components */}
    </div> );
}

export default App;
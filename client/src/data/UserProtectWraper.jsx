import axios from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate } from "react-router"
import { getProfileApi } from '../api/authApi'
import { useAuth } from '../context/AuthContext'

const UserProtectWrapper = ({ children }) => {

    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)
    const {setUser} = useAuth()

    useEffect(() => {
        const varifyUser = async () => {
            try {
                const userData = await getProfileApi()
                setUser?.(userData)
                setLoading(false)
            } catch (error) {
                console.error("Auth check failed", error.message)
                navigate("/register")
            }
        }
        varifyUser()
    },[navigate, setUser])

    if(loading){
        return(
            <div className='flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950 dark:text-white'>
                Loading...
            </div>
        )
    }
  return (
    <>
      {children}
    </>
  )
}

export default UserProtectWrapper;

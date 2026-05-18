// components/SetupInterceptor.js
import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import setupAxiosInterceptors from "../utils/axiosInterceptor"


function SetupInterceptor() {
  const navigate = useNavigate()

  useEffect(() => {
    setupAxiosInterceptors(navigate)
  }, [navigate])

  return null
}

export default SetupInterceptor

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import {Eye,EyeOff  } from 'lucide-react'
import { toast } from 'react-toastify'
import axios from 'axios'
import logo from '../assests/images/logo.png'

const Login = () => {
    const navigate = useNavigate();

    const [register, setRegister]  = useState('')
    

    const [showPassword, setShowPassword] = useState(true)
    const [loginData, setLoginData] = useState(
        {
            name:"",
            email:"",
            password:""
        }
    )

    const inputHandler = (e) =>{
        setLoginData((prev) => ({...prev, [e.target.name]:e.target.value.replace(/^\s+/, '')}))
    }

    console.log(loginData);
    console.log(showPassword);
    console.log(showPassword);


    //login 

    const login = async () =>{
      if(loginData.email){
        if(loginData.password){
          const response = await axios.post("https://assana-test.vercel.app/auth/login/login-verification",loginData);
            if(response.data.status){
              localStorage.setItem("token",response.data.result.token);
              setLoginData({
                name:"",
                email:"",
                password:"",
              })
              toast.success("Login Successfully")

              navigate("/dashboard");
            
            }else{
            toast.error(response.data.message)

            }
        }else{
            toast.error("Password is Required")
        }
      }
      else{
            toast.error("Email is Required")

      }
    }

  return (
    <div className='flex flex-col justify-center items-center h-screen'>
          <div className='flex justify-center items-center'><img src={logo} alt='logo' className='h-30 w-30' /></div>
        <div className=' w-140 flex flex-col gap-y-8 p-4'>
            <h1 className='text-3xl font-bold text-center gap-y-0'>Login</h1>
            {register==="register"?<div className=''>
                <label className='font-bold' >Name</label>
                <input type='text' name='name' value={loginData.name} onChange={inputHandler} placeholder='admin' className='border-0 w-full p-3 outline-0 rounded-lg mt-2 placeholder-black bg-[#1c1c641f]' />
            </div>:''}
            <div className=''>
                <label className='font-bold' >E-mail</label>
                <input type='email' name='email' value={loginData.email} onChange={inputHandler} placeholder='example@gmail.com' className='border-0 w-full p-3 outline-0 rounded-lg mt-2 placeholder-black bg-[#1c1c641f]' />
            </div>
            <div>
                <label className='font-bold'>Password</label>
                <div className='relative'>
                    <input type={showPassword?'password':'text'} name='password' value={loginData.password} onChange={inputHandler} placeholder='' className='border-0 outline-0 w-full p-3 rounded-lg mt-2 placeholder-black bg-[#1c1c641f]' />
                    
                    <span onClick={()=>setShowPassword((prev)=>!prev)}>{showPassword?<Eye  className='absolute  outline-0 right-5 top-8.5 transform -translate-y-1/2 text-gray-500 cursor-pointer'/>:<EyeOff  className='absolute  outline-0 right-5 top-8.5 transform -translate-y-1/2 text-gray-500 cursor-pointer'/>}</span>
                </div>
            </div>
            <div>
                <button className='bg-[#ed7d7d] py-3 w-full text-white hover:bg-[#ed7d7dd3]' onClick={()=>{register==="register"? Register():login()}}>Continue</button>
            </div>

        </div>
    </div>
  )
}

export default Login
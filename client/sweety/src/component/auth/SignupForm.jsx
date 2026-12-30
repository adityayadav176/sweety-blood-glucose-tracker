import React, { useState } from 'react'
import {Mail, Lock, LockOpen, Loader, User} from "lucide-react";
import {NavLink, useNavigate} from "react-router"
import { useAuth } from '../../Hooks/hook';

function SignupForm() {
  const navigate = useNavigate();
  const {CreateAccount} = useAuth();
      const [IsPasswordVisible, setIsPasswordVisible] = useState(false);
      const [Error, setError] = useState("")
      const [Loading, setLoading] = useState(false);
      const [Email, setEmail] = useState("")
      const [Password, setPassword] = useState("");
      const [Name, setName] = useState("");
      const [Role, setRole] = useState("user")
    
      // const navigate = useNavigate();
      const handleClick = async (e) => {
      e.preventDefault();
    
      setError("");
    
      if (!Email.trim()) {
        setError("Email is required");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(Email.trim())) {
      setError("Please enter a valid email");
      return;
    }

      if (!Name.trim()) {
        setError("Name is required");
        return;
      }
    
      if (Password.length < 8) {
        setError("Password must be at least 8 characters");
        return;
      }
    
      setLoading(true);
    
      try {
        CreateAccount({name: Name, email: Email, password: Password, role: Role});
        setEmail("");
        setPassword("");
        setName("");
        useNavigate("/login");
    
      } catch (error) {
        setError("Signup Failed");
      } finally {
        setLoading(false);
      }
    };
  return (
    <form onSubmit={handleClick} className='border border-[#b7c1cf] min-h-full p-5 shadow shadow-slate-200 bg-[#FFFFFF]'>
              
              <div className='mb-5'>
                <h1 className='font-medium text-xl'>Create your account with sweety</h1>
              <span className='text-[#334155] text-sm'>Start tracking your blood glucose with a clear, private logbook.</span>
              </div>
              
              <div className='border-b'/>

              <div className='mt-8'>
                <div className='mb-2 mt-5'>
                  <span className='text-slate-900'>Full name</span>
                <div className='relative'>
                    <User size={18} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-500'/>
                    <input value={Name} onChange={(e) => setName(e.target.value)} type="text" className='text-[#64748B] p-2 w-full h-10 border-slate-400 border' placeholder='John Doe' />
                </div>
                  <span className='text-slate-900'>Email address</span>
                <div className='relative'>
                    <Mail size={18} className='absolute right-3 top-1/2 -translate-y-1/2 text-slate-500'/>
                    <input value={Email} onChange={(e) => setEmail(e.target.value)} type="email" className='text-[#64748B] p-2 w-full h-10 border-slate-400 border' placeholder='name@example.com' />
                </div>

                <span className='text-slate-900'>Password</span>
                <div className='relative'>
                  <input value={Password} onChange={(e) => setPassword(e.target.value)} className='text-[#64748B] p-2 w-full h-10 border-slate-400 border' placeholder='name@example' type={IsPasswordVisible ? "text" : "password"} />
                    <button className='cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 text-slate-500' type="button" onClick={() => setIsPasswordVisible(!IsPasswordVisible)}>
                      {IsPasswordVisible ? <LockOpen size={18}/> : <Lock size={18}/>}
                  </button>
                </div>
                
                </div>
                {Error && <p className="text-sm text-red-600 flex items-center pb-2" role="alert">
  {Error}
</p>}
                <button type="submit" className={`${Error ? "" : "mt-5"} p-2 bg-[#0E766C] w-full flex gap-2 items-center justify-center h-10 text-white cursor-pointer hover:bg-[#086f65]`}>
                  {Loading && <Loader size={18} className=' animate-spin'/>}
                  <span>{Loading ? "Creating your account..." : "Create Account"}</span>
                </button>
                <div className='flex gap-2 items-center m-6'>
                  <Lock  size={15} className='text-[#334155] shrink-0'/>
                  <p className='text-[#334155] md:hidden text-sm'>Your account information is securely protected. Your readings are private and visible only to you.</p> 
                  <div className='text-[#334155] hidden md:block text-sm'>
                    <p className=''>Your account information is securely protected. Your readings are</p>
                    <p>private and visible only to you.</p> 
                  </div>
                </div>
              </div>
              <div className='border-t flex items-center justify-center pt-8 gap-1 text-sm text-[#334155]'>
                Already have an account? <NavLink className="text-[#0E766C] font-medium" to="/login">Login</NavLink>
              </div>
    </form>
  )
}

export default SignupForm

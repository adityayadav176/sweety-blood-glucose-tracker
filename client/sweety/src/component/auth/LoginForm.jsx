import React, { useState } from 'react'
import {Mail, Lock, LockOpen, Loader} from "lucide-react";
import {NavLink, useNavigate} from "react-router"

function LoginForm() {
  const [IsPasswordVisible, setIsPasswordVisible] = useState(false);
  const [Error, setError] = useState("")
  const [Loading, setLoading] = useState(true)
  const [Email, setEmail] = useState("")
  const [Password, setPassword] = useState("");

  // const navigate = useNavigate();
  const handleClick = async (e) => {
  e.preventDefault();

  setError("");

  if (!Email.trim()) {
    setError("Email is required");
    return;
  }

  if (Password.length < 8) {
    setError("Password must be at least 8 characters");
    return;
  }

  setLoading(true);

  try {
    // Call login API here

  } catch (error) {
    setError("Invalid email or password.");
  } finally {
    setLoading(false);
  }
};
  return (
    <form className='border border-[#b7c1cf] min-h-full p-5 shadow shadow-slate-200 bg-[#FFFFFF]'>
              
              <div className='mb-5'>
                <h1 className='font-medium text-xl'>Log in to Sweety</h1>
              <span className='text-[#334155] text-sm'>Welcome back. Continue to your glucose logbook.</span>
              </div>
              
              <div className='border-b'/>

              <div className='mt-8'>
                <div className='mb-2 mt-5'>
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
  Invalid email or password.
</p>}
                <button type="submit" onClick={() => handleClick()} className={`${Error ? "" : "mt-5"} p-2 bg-[#0E766C] w-full flex gap-2 items-center justify-center h-10 text-white cursor-pointer hover:bg-[#086f65]`}>
                  {Loading && <Loader size={18} className=' animate-spin'/>}
                  <span>Continue with email</span>
                </button>
                <div className='flex gap-2 items-center m-6'>
                  <Lock  size={15} className='text-[#334155] shrink-0'/>
                  <p className='text-[#334155] text-sm'>Next, you enter your password or a one-time code on a secure page.</p>
                </div>
              </div>
              <div className='border-t flex items-center justify-center pt-8 gap-1 text-sm text-[#334155]'>
                New to Sweety? <a className="text-[#0E766C] font-medium" href="/signup"> Create an account</a>
              </div>
            </form>
  )
}

export default LoginForm

import React, { useState } from 'react'
import LoginForm from '../component/auth/LoginForm';
import AuthLayout from '../component/auth/AuthLayout';
function Login() {

  return (
    <AuthLayout>
      <LoginForm/>
    </AuthLayout>
  )
}

export default Login

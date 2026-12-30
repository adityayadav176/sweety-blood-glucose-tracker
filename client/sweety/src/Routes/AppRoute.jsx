import React from 'react'
import {Routes, Route} from "react-router"
import Login from './../pages/Login';
import Signup from './../pages/Signup';
import Dashboard from '../component/layout/Dashboard';
import ProtectedRoute from './ProtectedRoute';


function AppRoute() {
  return (
    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/' element={<ProtectedRoute/>}>
        <Route path='/' element={<Dashboard/>}/>
      </Route>
    </Routes>
  )
}

export default AppRoute

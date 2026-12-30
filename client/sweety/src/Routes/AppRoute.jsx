import React from 'react'
import { Routes, Route } from "react-router"
import Login from './../pages/Login';
import Signup from './../pages/Signup';
import Dashboard from '../component/layout/Dashboard';
import ProtectedRoute from './ProtectedRoute';
import Profile from '../pages/Profile';
import Report from '../pages/Report';
import ReadingHistory from '../pages/ReadingHistory';
import AddReading from '../component/AddReading';
import Settings from '../pages/Settings';
import Home from '../component/layout/Home';
import DeleteReading from '../component/DeleteReading';

function AppRoute() {
    return (
        <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/delete' element={<DeleteReading />} />
            <Route path='/signup' element={<Signup />} />

            <Route element={<ProtectedRoute />}>
              <Route path='/' element={<Dashboard />} >
                <Route index element={<Home/>}/>
                <Route path='/profile' element={<Profile />} />
                <Route path='/reports' element={<Report />} />
                <Route path='/history' element={<ReadingHistory />} />
                <Route path='/add-reading' element={<AddReading />} />
                <Route path='/settings' element={<Settings />} />
              </Route>
            </Route>
        </Routes>
    )
}

export default AppRoute
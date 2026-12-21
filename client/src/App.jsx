import React from 'react'
import {Routes, Route} from 'react-router'
import Dashboard from './pages/Dashboard'
import RegisterPage from './pages/RegisterPage'
import UserProtectWrapper from './data/UserProtectWraper'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/" element={<UserProtectWrapper><Dashboard/></UserProtectWrapper>} />
      </Routes>
    </>
  )
}

export default App

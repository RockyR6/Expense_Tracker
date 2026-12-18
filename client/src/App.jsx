import React from 'react'
import {Routes, Route} from 'react-router'
import Dashboard from './pages/Dashboard'
import RegisterPage from './pages/RegisterPage'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </>
  )
}

export default App

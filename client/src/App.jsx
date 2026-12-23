import {Routes, Route} from 'react-router'
import Dashboard from './pages/Dashboard'
import RegisterPage from './pages/RegisterPage'
import UserProtectWrapper from './data/UserProtectWraper'
import { Toaster } from "react-hot-toast";
import LoginPage from './pages/LoginPage';

const App = () => {
  return (
    <>
    <Toaster position='top-right'/>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<UserProtectWrapper><Dashboard/></UserProtectWrapper>} />
      </Routes>
    </>
  )
}

export default App

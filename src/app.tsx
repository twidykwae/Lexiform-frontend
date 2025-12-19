import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from "./pages/LandingPage";
import AdminLogin from './pages/admin/Login'
import SignUp from './pages/SignUp'
import ContractGenerator from './pages/ContractGenerator'
import ProtectedRoute from './components/ProtectedRoutes'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/signup" element={<SignUp />} />
          
          {/* Protected routes */}
          <Route 
            path="/contract-generator" 
            element={
              <ProtectedRoute>
                <ContractGenerator />
              </ProtectedRoute>
            } 
          />
          
          {/* Add more protected routes as needed */}
          {/* <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} /> */}
          {/* <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} /> */}
        </Routes>
      </div>
    </Router>
  )
}

export default App
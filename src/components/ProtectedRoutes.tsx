import { useEffect } from 'react'
import { isAuthenticated } from '../api/auth'

const ProtectedRoute = ({ children }) => {
  useEffect(() => {
    if (!isAuthenticated()) {
      // Redirect to login if not authenticated
      window.location.href = '/admin/login'
    }
  }, [])

  // Only render children if authenticated
  if (!isAuthenticated()) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-lightbrown-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-lightbrown-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Checking authentication...</p>
        </div>
      </div>
    )
  }

  return children
}

export default ProtectedRoute
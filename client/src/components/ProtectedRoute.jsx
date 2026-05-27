import { Navigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'

const ProtectedRoute = ({ children }) => {
  const { token } = useAppContext()

  if (token === null || token === "null" || token === "undefined" || token.trim() === "") {
    return <Navigate to="/admin/login" replace />
  }

  return children
}

export default ProtectedRoute

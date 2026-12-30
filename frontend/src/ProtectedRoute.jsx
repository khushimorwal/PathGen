import { Navigate } from 'react-router';
import { getToken } from './api';

// Shows the page only when the user is logged in.
// Otherwise the user is sent to the login page.
function ProtectedRoute({ children }) {
  if (!getToken()) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;

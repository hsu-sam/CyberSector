import { useAuth } from './Contexts/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function MainApp() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {isAuthenticated ? <Dashboard /> : <Login />}
    </div>
  );
}

export default MainApp;

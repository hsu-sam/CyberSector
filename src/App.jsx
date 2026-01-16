// App.jsx

import { AuthProvider } from './Contexts/AuthContext';
import MainApp from './MainApp';

function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;

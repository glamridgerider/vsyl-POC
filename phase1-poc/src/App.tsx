import './index.css';
import { useState } from 'react';
import LoginPage from './components/LoginPage';
import HomePage from './components/HomePage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <LoginPage onLogin={() => setIsAuthenticated(true)} />;
  }

  return <HomePage />;
}

export default App;

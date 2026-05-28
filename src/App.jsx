import { useState, useContext } from 'react';
import { AppContext } from './context/AppContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import { Toaster } from 'react-hot-toast';

function App() {
  const { user } = useContext(AppContext);
  const [showLogin, setShowLogin] = useState(true);

  // This wrapper ensures the Midnight Blue background covers the entire screen
  const PageWrapper = ({ children }) => (
    <div>
      {children}
    </div>
  );

  if (user) return (
    <PageWrapper>
      <Toaster position="top-right" />
      <Dashboard />
    </PageWrapper>
  );

  return (
    <PageWrapper>
      <Toaster position="bottom-center" />
      <div>
        {showLogin ? (
          <Login onSwitch={() => setShowLogin(false)} />
        ) : (
          <Signup onSwitch={() => setShowLogin(true)} />
        )}
      </div>
    </PageWrapper>
  );
}

export default App;
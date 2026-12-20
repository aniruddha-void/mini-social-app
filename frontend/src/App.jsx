import { Routes, Route } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import Feed from './pages/Feed';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Feed />} />
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/signup" element={<AuthPage mode="signup" />} />
    </Routes>
  );
}

export default App;

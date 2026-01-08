import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from '@/components/Layout/MainLayout';
import Dashboard from '@/pages/Dashboard/UserListPage';
import UserDetailPage from '@/pages/Dashboard/UserDetailPage';
import './styles/App.css';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users/:id" element={<UserDetailPage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;

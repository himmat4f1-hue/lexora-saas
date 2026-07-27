import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import PublicLayout from './layouts/PublicLayout';
import ProtectedLayout from './layouts/ProtectedLayout';
import AdminLayout from './layouts/AdminLayout';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<div>Home Page</div>} />
            <Route path="login" element={<div>Login Page</div>} />
            <Route path="signup" element={<div>Signup Page</div>} />
          </Route>

          <Route path="/dashboard" element={<ProtectedLayout />}>
            <Route index element={<div>Dashboard</div>} />
            <Route path="services" element={<div>Services</div>} />
            <Route path="plans" element={<div>Plans</div>} />
            <Route path="wallet" element={<div>Wallet</div>} />
            <Route path="profile" element={<div>Profile</div>} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<div>Admin Dashboard</div>} />
            <Route path="users" element={<div>Users</div>} />
            <Route path="payments" element={<div>Payments</div>} />
            <Route path="tickets" element={<div>Tickets</div>} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;

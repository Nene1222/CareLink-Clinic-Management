import React from 'react';
import { Routes, Route } from 'react-router-dom';
import logo from './logo.svg';
import './App.css';
import RootLayout from './app/layout';
import LoginPage from './app/login/page';
import RoleSelectPage from './app/role-select/page';
import DashboardPage from './app/dashboard/[role]/page';

function App() {
  return (
    <RootLayout>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/role-select" element={<RoleSelectPage />} />
        <Route path="/dashboard/:role" element={<DashboardPage />} />
        {/* Add other routes as needed */}
      </Routes>
    </RootLayout>
  );
}

export default App;

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Login';
import RegistrationForm from './RegistrationForm';
// import LoginSuccess from './LoginSuccess';
import HomePage from './HomePage';
import LiveCharts from './LiveCharts';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<RegistrationForm />} />
        {/* <Route path="/login-success" element={<LoginSuccess />} /> */}
        <Route path="/live-charts" element={<LiveCharts />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

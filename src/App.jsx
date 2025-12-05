import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from './router/protectedRoute.jsx';
import './App.css';
import { Login } from './pages/LoginPage';
import { Layout } from './layouts/Layout.jsx';
import { Signup } from './pages/SignupPage.jsx';
import { Home } from './pages/HomePage.jsx';
import { Chatbot } from './pages/ChatbotPage.jsx';
import { AppointmentPage } from './pages/AppointmentPage.jsx';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Chatbot />} />
          <Route path="appointment" element={<AppointmentPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;

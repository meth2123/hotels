import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { Toaster } from "./components/ui/toaster";

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import Login from './pages/Login';
import LegalTerms from './pages/LegalTerms';
import Privacy from './pages/Privacy';
import TermsOfService from './pages/TermsOfService';

// Admin Components
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';

// Layout Component for public pages
const PublicLayout = ({ children }) => (
  <>
    <Header />
    {children}
    <Footer />
  </>
);

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={
              <PublicLayout>
                <Home />
              </PublicLayout>
            } />
            
            <Route path="/about" element={
              <PublicLayout>
                <About />
              </PublicLayout>
            } />
            
            <Route path="/services" element={
              <PublicLayout>
                <Services />
              </PublicLayout>
            } />
            
            <Route path="/portfolio" element={
              <PublicLayout>
                <Portfolio />
              </PublicLayout>
            } />
            
            <Route path="/testimonials" element={
              <PublicLayout>
                <Testimonials />
              </PublicLayout>
            } />
            
            <Route path="/contact" element={
              <PublicLayout>
                <Contact />
              </PublicLayout>
            } />

            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />

            {/* Legal Routes */}
            <Route path="/mentions-legales" element={<LegalTerms />} />
            <Route path="/confidentialite" element={<Privacy />} />
            <Route path="/cgv" element={<TermsOfService />} />

            {/* Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute requireAdmin={true}>
                <AdminLayout>
                  <Dashboard />
                </AdminLayout>
              </ProtectedRoute>
            } />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </AuthProvider>
    </div>
  );
}

export default App;
import './App.css';
import Contact from './Contact';
import Home from './home';
import About from './About';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Form from './Form';
import Login from './login';
import Signup from './Signup';
import DoctorDashboard from './DoctorDashboard';
import PatientList from './components/PatientList';
import Sidebar from './components/Sidebar';
import AppointmentsTable from './components/AppointmentTable';

// Component that contains the routing logic
function MainLayout() {
  const location = useLocation();

  // Routes where sidebar should be hidden
  const hideSidebarRoutes = ['/', '/login', '/Signup', '/Form', '/Contact', '/About'];

  // Check if current path matches one of them
  const shouldHideSidebar = hideSidebarRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Conditionally show Sidebar */}
      {!shouldHideSidebar && <Sidebar />}

      {/* Main content area */}
      <div className="flex-1 p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/form" element={<Form />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/doctorDashboard" element={<DoctorDashboard />} />
          <Route path="/patientList" element={<PatientList />} />
          <Route path="/appointments" element={<AppointmentsTable />} />
        </Routes>
      </div>
    </div>
  );
}

// Wrap MainLayout in Router
function App() {
  return (
    <Router>
      <MainLayout />
    </Router>
  );
}

export default App;

import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import SelectSlots from './pages/SelectSlots';
import ScheduledClasses from './pages/ScheduledClasses';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/select-slots" element={<SelectSlots />} />
      <Route path="/scheduled-classes" element={<ScheduledClasses />} />
    </Routes>
  );
}

export default App;

import { Routes, Route } from 'react-router-dom';
import LandingPage from './components/landing/LandingPage';
import WorkbenchPage from './components/workbench/WorkbenchPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/workbench" element={<WorkbenchPage />} />
    </Routes>
  );
}

export default App;
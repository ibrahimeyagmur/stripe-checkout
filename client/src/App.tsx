import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Result from './pages/Result';
import Cancel from './pages/Cancel';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-dark">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/result" element={<Result />} />
            <Route path="/cancel" element={<Cancel />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

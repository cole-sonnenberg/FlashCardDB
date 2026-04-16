import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Box } from '@mui/material';
import './App.css';
import Home from './pages/home'
import Template from './pages/template';
import Navbar from './components/navbar';

function App() {
  return (
    <BrowserRouter>
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(to bottom, #0f172a, #1e293b)',
          color: 'white',
        }}
      >
        <Navbar />

        <Box sx={{ px: 3, py: 4 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="template" element={<Template />} />
          </Routes>
        </Box>
      </Box>
    </BrowserRouter>
  );
}

export default App;
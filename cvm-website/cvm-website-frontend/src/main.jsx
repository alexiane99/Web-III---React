import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from "react-router";
import './css/global.css'
import Index from './pages/index'
import Etu from './pages/etu';
import Services from './pages/services'; // double clic, ctrl + space pour import 
import Programmes from './pages/programmes'; 

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/etu" element={<Etu />} />
            <Route path="/services" element={<Services />} />
            <Route path="/programmes" element={<Programmes />} />
        </Routes>
    </BrowserRouter>
)

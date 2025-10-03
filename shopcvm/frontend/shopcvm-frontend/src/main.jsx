import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from "react-router";
import './css/global.css'
import Index from './pages/index'
import Products from './pages/products'
import Contacts from './pages/contacts';

createRoot(document.getElementById('root')).render( // va chercher le div "root" dans le fichier index.html
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/produits" element={<Products />} />
            <Route path="/contacts" element={<Contacts />} />
        </Routes>
    </BrowserRouter>
)

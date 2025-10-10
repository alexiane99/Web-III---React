import { NavLink } from "react-router";

export default function MainLayout({children}) { // prend les accolades 

    return (
        <>
            <header>
                <h1>
                    
                </h1>
            </header>
            <nav>
                <ul>
                    <li><NavLink to="/">Accueil</NavLink></li>
                    <li><NavLink to="/etu">Etudiants</NavLink></li>
                    <li><NavLink to="/services">Services</NavLink></li>
                    <li><NavLink to="/programmes">Programmes</NavLink></li>
                </ul>
            </nav>
                <main>
                    {children} 
                </main>
            <footer></footer>
        </>
    )
}
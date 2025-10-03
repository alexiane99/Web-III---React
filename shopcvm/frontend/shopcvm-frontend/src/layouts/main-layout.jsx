// props = paramètres/données qu'on injecte dans un component 
// children = ce qui est entre

import {NavLink} from "react-router"
import logo from '../assets/img/logo.png'

export default function MainLayout({titleColor = "blue", title="asfd", children}) {

    // <!--height={60}--!>
    return (
    <>
        <header className="flex rounded border justify-between items-center border-amber-900 p-4">

            <img src={logo} className="h-20"></img> 
                <h1 className="text-2x1" style={ {color : titleColor} }>{title ?? "Inconnu!"}</h1>
        </header>
        <nav>
            <ul>
                <li><NavLink to="/">Accueil</NavLink></li>
                <li><NavLink to="/produits">Produits</NavLink></li>
                <li><NavLink to="/contacts">Contacts</NavLink></li>
            </ul>
        </nav>
            <main>
                {children}
            </main>
            <footer></footer>
    </>

    )
}
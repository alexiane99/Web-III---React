// rafc -> snippet pour créer component 
// import React from 'react'

import MainLayout from "../layouts/main-layout";
import Button from "../components/button";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";

export default function Products() {

    //useState = retourne la variable et un "setter" (lorsqu'on veut la modifier)

    const [produits, setProduits] = useState(["Café", "Thé", "Vodka"]); // permet de mettre à jour le navigateur
    const [error, SetError] = useState(false);
    let isLoaded = useRef(false)

    console.log("page chargée 2");

    useEffect(() => {

        console.log("page chargée");

        // Vite comprend que le début est /api, alors redirigé vers le localhost:8000
        fetch("/api/products.php", {})
        .then(response => response.json())
        .then(data => {
            
            console.log(data);
            setProduits(data);
        })

        return () => {

            console.log("on quitte la page");
        }

    }, []); // [] indique au chargement de la page 

    useEffect(() => {

        if (isLoaded.current) {

            console.log("produits modifiés");
        }

        isLoaded.current = true; 
        
    }, [produits]); // si on met une variable, va exécuter le code 


    //let produits = ["Café", "Thé", "Vodka"];

    const ajout = () => { // permet d'attendre avant d'être exécuté

        //alert("ici")
        let name = prompt("Nom du produit");
        produits.push(name);

        setProduits([...produits]); // on doit destructurer pour refaire un tableau donc [...]
        // si c'était une string, bool, int, pas besoin; utile pour tableau
    
    }

    const remove = () => { // permet d'attendre avant d'être exécuté

        //alert("non")
        produits.pop();

        setProduits([...produits]);
    
    }

    return (
        <>
        <MainLayout title="Nos produits">
            <div>
                {
                    produits.length < 5 ?
                        <div className="text-blue-800">
                            Manque de stocks
                        </div>

                        : null
                }
                {
                    produits?.map(product => { // on utilise map et non for reach|

                        return  (
                       
                            <div key={product} className="px-2 text-green-600">
                                {product}
                            </div>
                        
                        )
                    })
                }
            </div>
            <div>
                <Button onClick ={ajout} className="font-bold" text="Ajouter produit">
                    Ajouter produit
                </Button>
                <Button onClick ={remove} className="font-bold" text="Enlever produit">
                    Enlever produit
                </Button>
            </div>
        </MainLayout>
        </>
    )
}
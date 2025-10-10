import MainLayout from "../layout/main-layout";
import Button from "../components/button";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";

export default function Programmes() {

    // const [formations, set_formation] = useState(["techniques", "préuniv"]); 

    const [addProgramForm, setAddProgramForm] = useState({

        name: "",
        code : "",
    }); 

    const [programList, setProgramList] = useState(null)
    const [programType, setProgramType] = useState("")

    useEffect(()=> {

        if(programType == "techniques") {
            
            fetch("/api/programs.php", {}) 
            .then(response => response.json())
            .then(data => {

                console.log(data)
                setProgramList(data)
                
            })
        }

    }, [programType])

    const handleAddProgramm = e => {
        e.preventDefault(); // n'evoit pas le formulaire

        let formData = new FormData();
        formData.append("name", addProgramForm.name); // $_POST["name"]
        formData.append("code", addProgramForm.code); // $_POST["code"]
        
        fetch("/api/add_program.php", {
            method: "POST",
            body: formData
        })
        .then(response => response.json())
        .then( data => {
            
            setAddProgramForm(data)

            // réponse du serveur, afficher un message de succès/erreur??
        })
    }
    // const set_technique = () => {
        
    //     alert("techniques")

    //     {<div>
    //         <h1>Les formations techniques</h1>
    //         <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quod neque impedit doloribus facere debitis tempore dolor optio soluta totam aliquid, quo rem suscipit inventore libero itaque et vitae quaerat excepturi.</p>
    //     </div>
    //     }
    // }

    // const set_preuniv = () => {

    //     alert("preuniv")
        
    //     {<div>
    //         <h1>Les formations préuniversitaires</h1>
    //         <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quod neque impedit doloribus facere debitis tempore dolor optio soluta totam aliquid, quo rem suscipit inventore libero itaque et vitae quaerat excepturi.</p>
    //     </div>
    //     }

    // }

  return ( 
    <>
        <MainLayout title="Programmes">
            <div className="flex space-between">
                Les formations
                <Button onClick={()=> setProgramType("techniques")}>Formations techniques</Button>
                <Button onClick={()=> setProgramType("préuniv")}>Formation préuniversitaires</Button>
            </div>

            {
                programType == "techniques" ?
                <> 

                    <div>(techniques)Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat numquam libero, ipsam voluptatibus facere fugit molestias asperiores nulla velit veniam officiis odit corrupti eius culpa doloribus a nesciunt quos dolorem!</div>
                    <div>

                        {
                            programList?.map(prog => { // ? 

                                return <div key={prog}>{prog}</div>
                            })
                        } 
                    </div>
                    <form className="border-t-2 border-blue-500 mt-2 pt-2" action="" onSubmit={e => handleAddProgramm(e)}>
                       <div> 
                            <input className="border border-gray-300" value={addProgramForm.name} onChange={(e) => setAddProgramForm({...addProgramForm, name : e.target.value})} type="text" name="nom-programme" />
                        </div>
                        <div> 
                            <input className="border border-gray-300" value={addProgramForm.code} onChange={(e) => setAddProgramForm({...addProgramForm, code : e.target.value})} type="text" name="code-programme" />
                        </div>
                        <div>
                            <Button type="submit">Envoyer</Button>
                        </div>

                    </form>
                
                </>
                
                : 

                programType == "préuniv" ?
                <div>
                    (pré)Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat numquam libero, ipsam voluptatibus facere fugit molestias asperiores nulla velit veniam officiis odit corrupti eius culpa doloribus a nesciunt quos dolorem!</div>
                
                : null
            }

        </MainLayout>
   </>
  ) 
}
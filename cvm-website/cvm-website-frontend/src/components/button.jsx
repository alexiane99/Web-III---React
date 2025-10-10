export default function Button({type="button", className = "", text, children, onClick}) { // reçoit className ou {children}

    // doit mettre un espace après le "xyz " + className
    // si on écrit {console.log(123)}, va s'exécuter directement

    return <>


        <button onClick={onClick} type={type} className={"rounded border border-slate-400 p-1 hover:bg-slate-200 " + className}> 
           {text ?? children} 
        </button>
    </>

}
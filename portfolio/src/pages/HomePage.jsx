import { useState } from "react";



export default function HomePage() {
    const[tema, setTema] = useState("dark");

    return(
        <div className= {'app ${tema}'}>

        


        </div>
    );
}
import { useState } from "react";

export default function DummyParagraph() {

    const [faded, setFaded] = useState(false);

    return (

        <p className={"mb-3 " + (faded ? "opacity-30" : "")} // setter, modifie
            onMouseOver={() => setFaded(true)}
            onMouseOut={() => {setFaded(false)}}
        >

            Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam at cum quis. Odit, quidem architecto. Nobis quisquam odit magni labore? Modi ipsa, facere nesciunt sunt laboriosam consectetur ab cum incidunt?
        </p>
    )
}
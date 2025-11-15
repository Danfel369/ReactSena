import { Outlet } from "react-router-dom";

export default function AsideDerecha(){
    return(
        <section>
            <h2>Este lado va a cambiar si presiona el boton</h2>
            <Outlet></Outlet>
        </section>
    )
}
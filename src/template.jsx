import {Outlet} from "react-router-dom";
import FooterComp from "./components/FooterComp";
import {NavbarComp} from "./components/NavbarComp";

export default function Template(){
    return(
        <>
            <NavbarComp/>
            <Outlet/>   
            <FooterComp/>
        </>
    )
}
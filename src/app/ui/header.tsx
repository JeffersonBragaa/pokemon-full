import { headers } from "next/headers";
import Image from "next/image";
import pokemonLogo from 'public/pokemon-logo.png'
import '../styles/header.css';
import UserInfo from "./userinfo";
import LogoutButton from "./logout-bnt";
import { isSessionValid } from "@/libs/session";
export default async function Header(){
    
    const isLogged = await isSessionValid();
    let userEmail: string = ""; 

    if(isLogged){
        userEmail = isLogged?.userEmail as string; 
    }
    
    return(
        <header>
            <section className="header__container">
                
                <Image 
                    src={pokemonLogo}
                    alt="Logo pokemon"
                    className="header__logo"
                />
                <nav>
                    <ul className="header__navigation">
                        <li><a href="">poke api</a></li>
                        <li><a href={'/dashboard/'}>Pagina inicial</a></li>
                    </ul>
                </nav>
            </section>

            <section className="user-info-logout">
                {isLogged && <UserInfo userEmail={userEmail}/>}
                {isLogged && <LogoutButton/>}
            </section>
        </header>
    )
}
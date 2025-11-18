import { headers } from "next/headers";
import Image from "next/image";
import pokemonLogo from 'public/pokemon-logo.png'
import '../styles/header.css';
export default function Header(){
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
                        <li><a href="">Pagina inicial</a></li>
                    </ul>
                </nav>
            </section>
        </header>
    )
}
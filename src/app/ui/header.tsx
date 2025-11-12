import { headers } from "next/headers";
import Image from "next/image";
import pokemonLogo from 'public/pokemon-logo.png'
export default function Header(){
    return(
        <header>
            <section className="section">
                
                <Image 
                    src={pokemonLogo}
                    alt="Logo pokemon"
                    className="Img-logo"
                />
                <nav>
                    <ul className="ul-rigth-side">
                        <li><a href="">poke api</a></li>
                        <li><a href="">Pagina inicial</a></li>
                    </ul>
                </nav>
            </section>
        </header>
    )
}
import bulbasaur from 'public/bulbasaur.png'
import Image from 'next/image'
import '@/app/styles/footer.css';
import '../styles/footer.css';
export default function Footer(){

    return(
        <footer>
            <section className='footer'>
                <Image
                    src={bulbasaur}
                    alt="bubasauro"
                />
                <Image
                    src={bulbasaur}
                    alt="bubasauro"
                />
                <Image
                    src={bulbasaur}
                    alt="bubasauro"
                />
                <Image
                    src={bulbasaur}
                    alt="bubasauro"
                />
            </section>
            <section>
                <p>feito com &hearts; por <a href="">GitHub</a></p>
            </section>
        </footer>
    )
}
import bulbasaur from 'public/bulbasaur.png'
import Image from 'next/image'
import '@/app/styles/footer.css';
import '../styles/footer.css';
export default function Footer(){

    return(
        <footer>
            <section className='footer-images'>
                <Image
                    src={bulbasaur}
                    alt="bubasauro"
                    className="img-footer"
                />
                <Image
                    src={bulbasaur}
                    alt="bubasauro"
                    className="img-footer"
                />
                <Image
                    src={bulbasaur}
                    alt="bubasauro"
                    className="img-footer"
                />
                <Image
                    src={bulbasaur}
                    alt="bubasauro"
                    className="img-footer"
                />
            </section>
            <section>
                <p>feito com &hearts; por <a href="">GitHub</a></p>
            </section>
        </footer>
    )
}
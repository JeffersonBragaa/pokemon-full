import Image from "next/image";
import pokeLogo from 'public/pokemon-logo.png';
import userIcon from 'public/user.png';
import padLock from 'public/padlock.png';
import Link from "next/link";
import { redirect } from "next/navigation";

import '@/app/styles/login.css';

export default function Login(){
    
    const loginAction = async () =>{
        'use server'
        redirect('/dashboard')
    }
    
    return(
        <form action={loginAction} className="login-form">
            <div>
                <Image 
                    src={pokeLogo}
                    alt='logo pokemon'
                    className=""
                />
            </div>
            <div>
                <section className="user-input">
                    <Image 
                        src={userIcon}
                        alt="icone"
                    />
                    <input type="email" 
                        name="email"
                        id="email"
                        placeholder="Email"
                        aria-label="Email"
                    />

                </section>
                <section className="user-input">
                    <Image 
                        src={padLock}
                        alt="icone de senha"
                    />
                    <input type="ptext" 
                        name="senha"
                        id="senha"
                        placeholder="Senha"
                        aria-label="Senha"
                    />

                </section>
            </div>
            <button>Entrar</button>

            <div className="link-cadastrar">
                Não tem conta? Clique <Link href='/create' className="btn-crair-conta">aqui</Link>
            </div>
        </form>
    )
}
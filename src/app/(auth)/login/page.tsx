import Image from "next/image";
import userIcon from 'public/user.png';
import padLock from "public/padlock.png";
import Link from "next/link";
import { redirect } from "next/navigation";

import '@/app/styles/login.css';

export interface loginCredenciais{
    email: string, 
    senha: string
}

export default function Login(){
    
    const loginAction = async () =>{
        'use server'
        redirect('/dashboard')
    }
    
    return(
        <form action={loginAction} className="login-form">
            <div className="login-form__inputs">
                <section className="input-field">
                    <Image 
                        src={userIcon}
                        alt="icone de usuário"
                    />
                    <input type="email" 
                        name="email"
                        id="email"
                        placeholder="Email"
                        aria-label="Email"
                    />
                </section>
                <section className="input-field">
                    <Image 
                        src={padLock}
                        alt="icone de senha"
                    />
                    <input type="password" 
                        name="senha"
                        id="senha"
                        placeholder="Senha"
                        aria-label="Senha"
                    />
                </section>
            </div>
            <button className="login-form__submit">Entrar</button>

            <div className="login-form__register">
                Não tem conta? Clique <Link href='/create' className="register-link">aqui</Link>
            </div>
        </form>
    )
}
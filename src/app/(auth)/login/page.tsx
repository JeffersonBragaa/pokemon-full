'use client';

import Image from "next/image";
import userIcon from 'public/user.png';
import padLock from "public/padlock.png";
import pokeLogo from "public/pokemon-logo.png";
import Link from "next/link";
import { redirect } from "next/navigation";

import '@/app/styles/login.css';
import { z } from "zod";
import toast from "react-hot-toast";
import { validaCredencias } from "@/libs/credencias";

export interface loginCredenciais {
    email: string, 
    senha: string
}

const LoginSchema = z.object({
    email: z.string().email({ message: "Email inválido" }).trim().nonempty({ message: "Email é obrigatório" }),
    senha: z.string({ message: "Senha é obrigatória" }).trim().min(6, { message: "Senha deve ter no mínimo 6 caracteres" }),
});

export default function Login() {
    
    const loginAction = async (formData: FormData) => {
        // Extrair os dados do formulário
        const loginData: loginCredenciais = {
            email: formData.get('email') as string,
            senha: formData.get('senha') as string
        }

        // Verificar se os dados são válidos com zod
        const zodResult = LoginSchema.safeParse(loginData);
        if(!zodResult.success) {
            let errorMsg = '';
            zodResult.error.issues.forEach((i) => {
                errorMsg += ` - ${i.message}\n`
            })
            toast.error(`Erro no login: \n${errorMsg}`);
            return;
        }

        // Verificar se é usuário legítimo e criar session token
        const loginValidacao = await validaCredencias({
            email: loginData.email,
            senha: loginData.senha
        });
        
        if(loginValidacao) 
            return void toast.error(loginValidacao.error);

        // Se a validação for bem-sucedida, redirecionar
        redirect('/dashboard');
    }
    
    return(
        <form action={loginAction} className="login-form">
            <div>
                <Image 
                    src={pokeLogo}
                    alt='Logo do Pokemon'
                    className='form-image'
                />
            </div>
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
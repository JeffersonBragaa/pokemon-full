'use client'

import Image from "next/image";
import userIcon from 'public/user.png';
import padLock from "public/padlock.png";
import { z } from 'zod';
import { toast } from "react-hot-toast";
import { createUser } from "@/libs/credencias";
import Link from "next/link";
import { redirect } from "next/navigation";

import '@/app/styles/login.css';
import { loginCredenciais } from "../login/page";

const CreateUserSchema = z.object({
    email: z.string().trim().email({message: 'Email é obrigatorio'}).nonempty({message: 'Email é obrigatorio'}),
    senha: z.string({ message: 'insira uma senha' }).trim().min(4, { message: 'Senha precida de no minimo 4 caractere' }),
    confsenha: z.string({ message: 'Insira uma confirmação de senha' }).trim().min(4, { message: 'Confirmar requer no minimo 4 caracteres' }),
}).refine(data => data.senha === data.confsenha, {
    message: 'Senhas nao conferem',
    path: ["confsenha"]
});

export default function CreateUser() {

    const createUserClient = async (formData: FormData) => {
        const userData = {
            email: formData.get('email') as string,
            senha: formData.get('senha') as string,
            confsenha: formData.get('confsenha') as string
        };
        
        const result = CreateUserSchema.safeParse(userData);
    
        if (!result.success) {
            let errorMsg = '';
    
            result.error.issues.forEach((i) => {
                errorMsg = `${errorMsg} - ${i.message} \n`;
            });
    
            toast.error(`Erro ao criar usuario: \n${errorMsg}`);
            return;
        }
    
        const retorno = await createUser(userData as loginCredenciais);
        if (typeof retorno === 'object' && 'error' in retorno) {
            toast.error(retorno.error ?? "Erro desconhecido");
            return;
        }

        toast.success(retorno as string);
        redirect('/login');
    };

    return (
        <form action={createUserClient} className="login-form">
            <div className="login-form__inputs">
                <section className="input-field">
                    <Image src={userIcon} alt="icone de usuário" />
                    <input type="email" name="email" id="email" placeholder="Email" aria-label="Email" />
                </section>

                <section className="input-field">
                    <Image src={padLock} alt="icone de senha" />
                    <input type="password" name="senha" id="senha" placeholder="Senha" aria-label="Senha" />
                </section>

                <section className="input-field">
                    <Image src={padLock} alt="icone de senha" />
                    <input type="password" name="confsenha" id="confsenha" placeholder="Confirmar Senha" aria-label="Confirmar Senha" />
                </section>
            </div>

            <button className="login-form__submit">Cadastrar</button>
        </form>
    );
}

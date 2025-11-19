'use server'

import { loginCredenciais } from "@/app/(auth)/login/page";
import bcrypt from 'bcrypt';
import ConexaoBD from "./conexao-bd";
import { redirect } from "next/navigation";
import { createSessionToken } from "./session";
export async function createUser(dados: loginCredenciais) {
    const email = dados.email; 
    const senha = dados.senha;


    const senhaCrypt = await bcrypt.hash(senha, 10)

    const novoUser = {
        id: crypto.randomUUID(),
        email, 
        senha: senhaCrypt
    }

    const users = await ConexaoBD.retornaBD('usuarios-db.json');

    for(const user of users){
        if(user.email === email){
            return {error: 'Usuario ou senha incorreta'}
        }
    }

    users.push(novoUser);
    await ConexaoBD.armazenaBD('usuarios-db.json', users); 
    return 'Usuario criado com sucesso';
    
    redirect('/login')
}

export async function validaCredencias(data: loginCredenciais) {
    const email = data.email; 
    const senha = data.senha;

    const usuariosDB = await ConexaoBD.armazenaBD('usuarios-db.json'); 

    const user =  usuariosDB.find(u => u.email === email)

    if(!user){
        return {error: 'Usuario nao encontrado'};
    }

    const isMatch = await bcrypt.compare(senha, user.senha);

    if(isMatch){
        await createSessionToken(user.id, user.senha as string);
        redirect('/dashboard');
    }else{
        return {error: 'Usuario ou senha incorreta'}; 
    }
}
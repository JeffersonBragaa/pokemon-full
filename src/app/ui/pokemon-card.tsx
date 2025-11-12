import Image from "next/image";
import '@/app/styles/pokemon-card.css';
import Link from "next/link";
import ConexaoBD from "@/libs/conexao-bd";
import { redirect } from "next/navigation";
export interface PokemonProps{
    id: string,
    nome: string,
    img: string, 
    descricao: string,
}


export default function Pokemon(props: PokemonProps){
    
    const deletePokemon = async () => {
        'use server'
        const bd : string = 'pokemon-db.json';
        const pokemon = await ConexaoBD.retornaBD(bd);


        const pokemonToRemove = pokemon.findIndex((p) => p.id === props.id) //for

        pokemon.splice(pokemonToRemove, 1);

        await ConexaoBD.armazenaBD(bd, pokemon)

        redirect('/dashboard');
    }
    
    return(
        <div className="pokemonCard">
            <h2>{props.nome}</h2>
            <Image 
                src={props.img}
                alt={`imagem do pokemon ${props.nome}`}
                width={200}
                height={200}
            />
            <p>{props.descricao}</p>
            <div className="pokemon-buttons-container">
                <Link href={`/dashbord/edit/${props.id}`} id="btn-edit">Editar</Link>
                <form action={deletePokemon}>
                    <button id="bnt-delete">Deletar</button>
                </form>
            </div>
        </div>
    )
}
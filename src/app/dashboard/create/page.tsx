import { PokemonProps } from "@/app/ui/pokemon-card"
import ConexaoBD from "@/libs/conexao-bd";
import { redirect } from "next/navigation";
import "@/app/styles/create-pokemon.css";

const arquivo = 'pokemon-db.json';
export default function CreatePokemon() {
    
    const addPokemon = async (formData: FormData) => {
        'use server';
        const novoPokemon: PokemonProps = {
            id: crypto.randomUUID(), 
            nome: formData.get('nome') as string, 
            descricao: formData.get('descricao') as string, 
            img: formData.get('img') as string
        }

        const pokemonDb = await ConexaoBD.retornaBD(arquivo);
        pokemonDb.push(novoPokemon);
        await ConexaoBD.armazenaBD(arquivo, pokemonDb);
        redirect('/dashboard')
    }
    
    return (
        <section>
            <h2>inserir novo pokemon</h2>
            <form action={addPokemon} className="create-pokemon-form">
                <section className="">
                    <input 
                        type="text"
                        name="nome"
                        id="nome"
                        placeholder="Nome do pokemon"
                        aria-label="Nome do pokemon"
                    />
                </section>
                <section>
                    <input 
                        type="text"
                        name="descricao"
                        id="descricao"
                        placeholder="Descricao do pokemon"
                        aria-label="Descricao do pokemon"
                    />
                </section>
                <section>
                    <input 
                        type="text"
                        name="img"
                        id="img"
                        placeholder="imagem do pokemon"
                        aria-label="imagem do pokemon"
                    />
                </section>
                <button>Adicionar</button>
            </form>
        </section>
    )
}
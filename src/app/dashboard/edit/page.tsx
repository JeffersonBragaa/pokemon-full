import { PokemonProps } from "@/app/ui/pokemon-card"
import ConexaoBD from "@/libs/conexao-bd";
import { redirect } from "next/navigation";

const arquivo = 'pokemon-db.json';

interface EditPageProps {
    searchParams: Promise<{
        id?: string;
    }>
}

export default async function EditPokemon({ searchParams }: EditPageProps) {
    
    const params = await searchParams;
    const pokemonDb = await ConexaoBD.retornaBD(arquivo);
    const pokemonAtual = pokemonDb.find((p) => p.id === params.id);

    const pokemonEditar = async (formData: FormData) => {
        'use server'
        const id = formData.get('id') as string;
        const pokemonEditado: PokemonProps = {
            id: id,
            nome: formData.get('nome') as string,
            descricao: formData.get('descricao') as string,
            img: formData.get('img') as string
        }

        const pokemonDb = await ConexaoBD.retornaBD(arquivo);
        const pokemonRemove = pokemonDb.findIndex((p) => p.id === id);

        pokemonDb[pokemonRemove] = pokemonEditado;
        await ConexaoBD.armazenaBD(arquivo, pokemonDb);
        redirect('/dashboard')
    }

    return (
        <section>
            <h2>Editar Pokemon</h2>
            <form action={pokemonEditar} className="create-pokemon-form">
                <section className="">
                    <input
                        type="hidden"
                        name="id"
                        defaultValue={pokemonAtual?.id}
                    />
                    <input
                        type="text"
                        name="nome"
                        id="nome"
                        placeholder="Nome do pokemon"
                        aria-label="Nome do pokemon"
                        defaultValue={pokemonAtual?.nome}
                    />
                </section>
                <section>
                    <input
                        type="text"
                        name="descricao"
                        id="descricao"
                        placeholder="Descricao do pokemon"
                        aria-label="Descricao do pokemon"
                        defaultValue={pokemonAtual?.descricao}
                    />
                </section>
                <section>
                    <input
                        type="text"
                        name="img"
                        id="img"
                        placeholder="imagem do pokemon"
                        aria-label="imagem do pokemon"
                        defaultValue={pokemonAtual?.img}
                    />
                </section>
                <button>Salvar</button>
            </form>
        </section>
    )
}
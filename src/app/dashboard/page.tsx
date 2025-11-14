import Link from "next/link";
import Pokemon from "../ui/pokemon-card";
import ConexaoBD from "@/libs/conexao-bd";
import "@/app/styles/dashboard.css";
import '../styles/dashboard.css';

const bd: string = 'pokemon-db.json';

export default async function DisplayPokemon(){
    
    const dados = await ConexaoBD.retornaBD(bd); 
    console.log('Pokémons carregados:', dados);
    const pokemon = dados.map(p => {
        return <Pokemon {...p} key={p.id} />
    })

    return(
        <div className="dashboard-container">
            <Link href={'/dashboard/create'} className="add-pokemon">Adicionar</Link>
            <div className="cardContainer">
                {pokemon}
            </div>
        </div>
    )
}
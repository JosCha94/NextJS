import Link from "next/link";
import { Suspense } from "react";

type Pokemon = {
  id: number;
  name: string;
  image: string;
};

async function PokemonView({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id: rawId } = await searchParams;
  const parsed = Number(rawId);
  const id = Number.isInteger(parsed) && parsed >= 1 ? parsed : 1;

  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!response.ok) return <p>No se pudo cargar Pokémon</p>;

  const data = await response.json();
  const pokemon: Pokemon = {
    id: data.id,
    name: data.name,
    image: data.sprites.other.home.front_default,
  };

  return (
    <section id="center">
      <div className="hero">
        <img src={pokemon.image} alt={pokemon.name} className="w-48 h-48" />
        <p className="text-2xl font-bold capitalize text-center mt-5">
          {pokemon.name}
        </p>
      </div>
      <div>
        <h1 className="text-4xl font-bold text-center">Buscador de Pokémon</h1>
        <p className="text-[#a0aec0]">
          Haz clic en los botones para cambiar de Pokémon o explorar la lista
        </p>
      </div>
      <div className="flex gap-4">
        <Link className="counter" href={`/ssr_2?id=${Math.max(1, id - 1)}`}>
          Previous Pokémon: {Math.max(1, id - 1)}
        </Link>
        <div className="counter">Pokémon ID: {id}</div>
        <Link className="counter" href={`/ssr_2?id=${id + 1}`}>
          Next Pokémon: {id + 1}
        </Link>
      </div>
    </section>
  );
}

export default function Home({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  return (
    <Suspense fallback={<p>Cargando...</p>}>
      <PokemonView searchParams={searchParams} />
    </Suspense>
  );
}

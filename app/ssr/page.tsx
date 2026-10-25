import { cookies } from "next/headers";
import { Suspense } from "react";

async function changePokemon(formData: FormData) {
  "use server";
  const id = Number(formData.get("id"));
  const jar = await cookies();
  jar.set("pokemonId", String(id));
}

async function PokemonView() {
  const jar = await cookies();
  const parsed = Number(jar.get("pokemonId")?.value);
  const id = Number.isInteger(parsed) && parsed >= 1 ? parsed : 1;

  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!response.ok) return <p>No se pudo cargar Pokémon</p>;
  const data = await response.json();

  return (
    <section id="center">
      <img
        src={data.sprites.other.home.front_default}
        alt={data.name}
        className="w-48 h-48"
      />
      <p className="text-2xl font-bold capitalize text-center mt-5">
        {data.name}
      </p>
      <div className="flex gap-4">
        <form action={changePokemon}>
          <input type="hidden" name="id" value={Math.max(1, id - 1)} />
          <button className="counter cursor-pointer" type="submit">
            Previous Pokémon: {Math.max(1, id - 1)}
          </button>
        </form>
        <div className="counter">Pokémon ID: {id}</div>
        <form action={changePokemon}>
          <input type="hidden" name="id" value={id + 1} />
          <button className="counter cursor-pointer" type="submit">
            Next Pokémon: {id + 1}
          </button>
        </form>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<p>Cargando...</p>}>
      <PokemonView />
    </Suspense>
  );
}

import { cacheLife } from "next/cache";
import { Suspense } from "react";
import { AutoRefresh } from "./auto-refresh";

const START = Date.parse("2026-10-25T04:00:00Z");
const ROTATION_SECONDS = 60;

async function PokemonView() {
  "use cache";
  cacheLife({
    stale: ROTATION_SECONDS,
    revalidate: ROTATION_SECONDS,
    expire: ROTATION_SECONDS,
  });

  const minutes = Math.floor((Date.now() - START) / 60_000);
  const id = (minutes % 1025) + 1;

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
      <p className="counter">Pokémon ID: {id}</p>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <Suspense fallback={<p>Cargando...</p>}>
        <PokemonView />
      </Suspense>
      <AutoRefresh intervalMs={ROTATION_SECONDS * 1000} />
    </>
  );
}

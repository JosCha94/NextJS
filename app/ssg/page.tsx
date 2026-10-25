import { cacheLife } from "next/cache";

type Pokemon = {
  id: number;
  name: string;
  image: string;
};

type PokemonListResponse = {
  results: { name: string; url: string }[];
};

type PokemonDetail = {
  id: number;
  name: string;
  sprites: { other: { home: { front_default: string | null } } };
};

async function PokemonView() {
  "use cache";
  cacheLife("max");

  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
  if (!response.ok) return <p>No se pudo cargar Pokémon</p>;

  const data: PokemonListResponse = await response.json();
  const details = await Promise.all(
    data.results.map(async (entry) => {
      const detailResponse = await fetch(entry.url);
      if (!detailResponse.ok) return null;

      const detail: PokemonDetail = await detailResponse.json();
      const image = detail.sprites.other.home.front_default;
      if (!image) return null;

      return { id: detail.id, name: detail.name, image } satisfies Pokemon;
    }),
  );

  const pokemon = details.filter((item): item is Pokemon => item !== null);

  return (
    <section id="center">
      <div className="grid grid-cols-3 gap-8">
        {pokemon.map((item) => (
          <div key={item.id}>
            <img src={item.image} alt={item.name} className="w-48 h-48" />
            <p className="text-2xl font-bold capitalize text-center mt-5">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Page() {
  return <PokemonView />;
}

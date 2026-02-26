import { getGamesByIds, searchGames } from "@/app/api/api";
import Hero from "../components/Hero";
import GamesSlider from "../components/GamesSlider";

export default async function Home() {
  const [data, ps5, pc, customGames] = await Promise.all([
    searchGames("", 2, [], 9),
    searchGames(
      "",
      1,
      [
        { filterName: "platforms", option: "187" },
        { filterName: "ordering", option: "-metacritic" },
      ],
      10,
    ),
    searchGames("", 1, [{ filterName: "platforms", option: "4" }], 10),
    getGamesByIds(["799265", "58550", "2462", "494384", "452642", "452634"]),
  ]);
  const { results } = data.data;

  return (
    <section className="">
      <Hero />
      <GamesSlider
        title="Top Games for PS5"
        games={ps5.data.results}
        slidesPerView={4}
        tabletSlidesPerView={3}
        mobileSlidesPerView={2}
      />

      <GamesSlider
        title="Top Games"
        games={results}
        slidesPerView={4}
        tabletSlidesPerView={3}
        mobileSlidesPerView={2}
      />
      <GamesSlider
        big
        slidesPerView={2}
        tabletSlidesPerView={1}
        mobileSlidesPerView={1}
        title="PLAYSTATION EXCLUSIVES"
        games={customGames.map((game) => game.data)}
      />
      <GamesSlider
        title="Top PC Games"
        games={pc.data.results}
        slidesPerView={4}
        tabletSlidesPerView={3}
        mobileSlidesPerView={2}
      />
    </section>
  );
}

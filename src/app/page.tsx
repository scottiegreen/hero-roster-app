'use client';

import { useEffect, useState } from 'react';
import HeroCard from './components/HeroCard';

type Hero = {
  name: string;
  element: string;
  rarity: string;
  class: string;
  power: string;
  family: string;
  image: string;
};mm

export default function Page() {
  const [heroes, setHeroes] = useState<Hero[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/data/heroData.json')
      .then((res) => res.json())
      .then(setHeroes)
      .catch((err) => console.error('❌ Failed to load data', err));
  }, []);

  const handleUpdate = (updatedHero: Hero) => {
    setHeroes((prev) =>
      prev.map((hero) => (hero.name === updatedHero.name ? updatedHero : hero))
    );
    // Optional: Save updated data to localStorage or backend
  };

  const filtered = heroes.filter((hero) =>
    [hero.name, hero.class, hero.element, hero.family]
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="max-w-screen-xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Empires & Puzzles Hero Roster</h1>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by name, class, element..."
        className="w-full mb-6 border rounded px-4 py-2 shadow"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((hero) => (
          <HeroCard key={hero.name} hero={hero} onUpdate={handleUpdate} />
        ))}
      </div>
    </main>
  );
}

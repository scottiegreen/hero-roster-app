'use client';

import { useState } from 'react';

type Hero = {
  name: string;
  element: string;
  rarity: string;
  class: string;
  power: string;
  family: string;
  image: string;
};

export default function HeroCard({ hero, onUpdate }: { hero: Hero; onUpdate: (updated: Hero) => void }) {
  const [editing, setEditing] = useState(false);
  const [temp, setTemp] = useState<Hero>(hero);

  const handleSave = () => {
    setEditing(false);
    onUpdate(temp);
  };

  return (
    <div className="border rounded p-4 shadow-md transition hover:shadow-lg space-y-2">
      <img
        src={temp.image || 'https://via.placeholder.com/200x200.png?text=No+Image'}
        alt={temp.name}
        className="w-full h-40 object-cover rounded"
      />

      {editing ? (
        <>
          <input value={temp.name} onChange={(e) => setTemp({ ...temp, name: e.target.value })} className="w-full font-bold border rounded px-2 py-1" />
          <input value={temp.element} onChange={(e) => setTemp({ ...temp, element: e.target.value })} className="w-full border rounded px-2 py-1" />
          <input value={temp.class} onChange={(e) => setTemp({ ...temp, class: e.target.value })} className="w-full border rounded px-2 py-1" />
          <input value={temp.rarity} onChange={(e) => setTemp({ ...temp, rarity: e.target.value })} className="w-full border rounded px-2 py-1" />
          <input value={temp.power} onChange={(e) => setTemp({ ...temp, power: e.target.value })} className="w-full border rounded px-2 py-1" />
          <input value={temp.family} onChange={(e) => setTemp({ ...temp, family: e.target.value })} className="w-full border rounded px-2 py-1" />
          <button onClick={handleSave} className="bg-green-500 text-white px-2 py-1 rounded mt-2">Save</button>
        </>
      ) : (
        <>
          <h2 className="text-xl font-bold">{hero.name}</h2>
          <p className="text-sm text-gray-600">
            <strong>Element:</strong> {hero.element} | <strong>Class:</strong> {hero.class} <br />
            <strong>Rarity:</strong> {hero.rarity} | <strong>Power:</strong> {hero.power} <br />
            <strong>Family:</strong> {hero.family}
          </p>
          <button onClick={() => setEditing(true)} className="bg-blue-500 text-white px-2 py-1 rounded">Edit</button>
        </>
      )}
    </div>
  );
}

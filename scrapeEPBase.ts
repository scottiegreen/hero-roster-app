import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';

interface Hero {
  name: string;
  element: string;
  rarity: string;
  class: string;
  power: string;
  family: string;
  image: string;
}

(async function scrape() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('https://enpbase.com/', { waitUntil: 'networkidle2' });

  await page.waitForSelector('.MuiCard-root');

  const heroes: Hero[] = await page.$$eval('.MuiCard-root', (cards) =>
    cards.map((card) => {
      const name = card.querySelector('h6')?.textContent?.trim() ?? '';
      const image = card.querySelector('img')?.getAttribute('src') ?? '';
      const rows = Array.from(card.querySelectorAll('.MuiGrid-item')).map((el) =>
        el.textContent?.trim()
      );

      const element = rows[0] ?? '';
      const rarity = rows[1] ?? '';
      const heroClass = rows[2] ?? '';
      const power = rows[3] ?? '';
      const family = rows[4] ?? '';

      return {
        name,
        element,
        rarity,
        class: heroClass,
        power,
        family,
        image: image.startsWith('http') ? image : `https://enpbase.com${image}`,
      };
    })
  );

  await browser.close();

  const filePath = path.join(__dirname, 'public/data/heroData.json');
  fs.writeFileSync(filePath, JSON.stringify(heroes, null, 2));
  console.log(`✅ Scraped ${heroes.length} heroes from E&P Base`);
})();

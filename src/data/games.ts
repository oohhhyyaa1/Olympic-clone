import { photos, type Photo } from "./photos";

export interface OlympicGame {
  id: string; slug: string; title: string; year: number; season: "Summer" | "Winter";
  city: string; country: string; description: string; image: string;
}

const game = (slug: string, year: number, season: OlympicGame["season"], city: string, country: string, photo: Photo, description: string): OlympicGame =>
  ({ id: slug, slug, title: `${city} ${year}`, year, season, city, country, image: photo.src, description });

export const games: OlympicGame[] = [
  game("athens-1896", 1896, "Summer", "Athens", "Greece", photos.athens, "The first modern Games, with the marble Panathenaic Stadium as their centrepiece."),
  game("berlin-1936", 1936, "Summer", "Berlin", "Germany", photos.berlin, "Jesse Owens won four gold medals in a Games staged under the Nazi regime."),
  game("tokyo-1964", 1964, "Summer", "Tokyo", "Japan", photos.tokyo64, "The first Games held in Asia, introducing judo and volleyball."),
  game("moscow-1980", 1980, "Summer", "Moscow", "USSR", photos.moscow, "The first Games in Eastern Europe, held amid a wide international boycott."),
  game("beijing-2008", 2008, "Summer", "Beijing", "China", photos.beijing, "The Bird's Nest saw Bolt's world records while Phelps won eight golds in the pool."),
  game("tokyo-2020", 2021, "Summer", "Tokyo", "Japan", photos.tokyo2020, "Held a year late and largely without spectators because of the pandemic."),
  game("paris-2024", 2024, "Summer", "Paris", "France", photos.paris, "An opening ceremony along the Seine, a century after Paris last hosted."),
  game("milano-cortina-2026", 2026, "Winter", "Milano Cortina", "Italy", photos.milan, "Events spread across northern Italy, with ski mountaineering making its debut."),
  game("la-2028", 2028, "Summer", "Los Angeles", "United States", photos.losAngeles, "LA's third Summer Games, adding flag football, squash, cricket, lacrosse and baseball/softball."),
  game("brisbane-2032", 2032, "Summer", "Brisbane", "Australia", photos.brisbane, "The Games come to Queensland for the first time."),
];

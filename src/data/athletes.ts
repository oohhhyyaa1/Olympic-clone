import { photos, type Photo } from "./photos";

export interface Athlete {
  id: string; slug: string; name: string; country: string; sport: string;
  medals: { gold: number; silver: number; bronze: number };
  bio: string; image: string;
}

const athlete = (slug: string, name: string, country: string, sport: string, [gold, silver, bronze]: [number, number, number], photo: Photo, bio: string): Athlete =>
  ({ id: slug, slug, name, country, sport, medals: { gold, silver, bronze }, image: photo.src, bio });

export const athletes: Athlete[] = [
  athlete("johannes-klaebo", "Johannes Klæbo", "Norway", "Cross-country skiing", [11, 1, 1], photos.klaebo, "Klæbo won all six men's cross-country events at Milano Cortina 2026, taking his career total to 11 Olympic golds."),
  athlete("simone-biles", "Simone Biles", "United States", "Artistic gymnastics", [7, 2, 2], photos.biles, "Biles has 11 Olympic medals, including three golds from her 2024 comeback in Paris. Several skills in the code of points carry her name."),
  athlete("leon-marchand", "Léon Marchand", "France", "Swimming", [4, 0, 1], photos.marchand, "Marchand became the face of Paris 2024 with four individual golds, each in Olympic record time."),
  athlete("katie-ledecky", "Katie Ledecky", "United States", "Swimming", [9, 4, 1], photos.ledecky, "The greatest distance swimmer of her era, Ledecky has won gold at four Games in a row from London 2012 to Paris 2024."),
  athlete("armand-duplantis", "Armand Duplantis", "Sweden", "Athletics", [2, 0, 0], photos.duplantis, "The pole vault champion of Tokyo 2020 and Paris 2024, where he closed the night with a world record of 6.25 metres."),
  athlete("alysa-liu", "Alysa Liu", "United States", "Figure skating", [2, 0, 0], photos.liu, "After stepping away from skating and returning, Liu won the women's singles and the team event at Milano Cortina 2026."),
  athlete("usain-bolt", "Usain Bolt", "Jamaica", "Athletics", [8, 0, 0], photos.bolt, "Bolt won the 100m and 200m at three straight Games, from Beijing 2008 to Rio 2016."),
  athlete("michael-phelps", "Michael Phelps", "United States", "Swimming", [23, 3, 2], photos.phelps, "The most decorated Olympian in history, with 28 medals."),
  athlete("eliud-kipchoge", "Eliud Kipchoge", "Kenya", "Athletics", [2, 1, 1], photos.kipchoge, "A back-to-back Olympic marathon champion who first won an Olympic medal on the track in 2004."),
  athlete("neeraj-chopra", "Neeraj Chopra", "India", "Athletics", [1, 1, 0], photos.chopra, "Chopra's javelin gold in Tokyo was India's first Olympic title in athletics. He added silver in Paris."),
  athlete("arshad-nadeem", "Arshad Nadeem", "Pakistan", "Athletics", [1, 0, 0], photos.nadeem, "Nadeem threw an Olympic record 92.97 metres in Paris to win Pakistan's first individual Olympic athletics gold."),
  athlete("rafael-nadal", "Rafael Nadal", "Spain", "Tennis", [2, 0, 0], photos.nadal, "Singles gold at Beijing 2008 and doubles gold with Marc López at Rio 2016."),
];

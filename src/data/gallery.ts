import { photos, type Photo } from "./photos";

export interface GalleryItem { id: string; title: string; category: string; image: string; alt: string }

const item = (id: string, category: string, title: string, photo: Photo): GalleryItem => ({ id, category, title, image: photo.src, alt: title });

export const gallery: GalleryItem[] = [
  item("ceremony", "Ceremonies", "Opening night in Rio", photos.ceremony),
  item("gymnastics", "Summer", "Gymnastics podium, Paris", photos.gymnastics),
  item("vault", "Summer", "Duplantis over the bar", photos.duplantis),
  item("ski", "Winter", "Downhill in Bormio", photos.ski),
  item("steeple", "Summer", "Steeplechase in Paris", photos.steeplechase),
  item("cauldron", "Ceremonies", "The Milan cauldron", photos.cauldron),
  item("swim", "Summer", "Racing in the Paris pool", photos.swimming),
  item("liu", "Winter", "Alysa Liu on Olympic ice", photos.liu),
  item("velodrome", "Summer", "Inside the velodrome", photos.velodrome),
  item("curling", "Winter", "Curling in Cortina", photos.curling),
  item("breaking", "Summer", "Breaking", photos.breaking),
  item("closing", "Ceremonies", "Closing night in Paris", photos.closing),
];

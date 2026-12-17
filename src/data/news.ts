import { photos, type Photo } from "./photos";

export interface NewsArticle { id: string; slug: string; title: string; category: string; date: string; excerpt: string; content: string; image: string }

const story = (slug: string, category: string, date: string, title: string, photo: Photo, excerpt: string, content: string): NewsArticle =>
  ({ id: slug, slug, category, date, title, excerpt, content, image: photo.src });

export const news: NewsArticle[] = [
  story("klaebo-six", "Winter Games", "February 2026", "Six races, six golds for Klæbo", photos.klaebo, "The Norwegian swept the men's cross-country programme in Val di Fiemme.", "Johannes Høsflot Klæbo entered six events at Milano Cortina 2026 and won all of them. No athlete had won six golds at a single Winter Games before, and the run took his career total to eleven."),
  story("liu-return", "Winter Games", "February 2026", "Alysa Liu skates back to the top", photos.liu, "A champion who walked away, came back and won on her own terms.", "Liu retired from skating as a teenager, returned two years later and won the world title in 2025. In Milan she added Olympic gold in the women's singles and in the team event."),
  story("dakar", "Youth Olympics", "November 2026", "Dakar brings the Youth Games to Africa", photos.ceremony, "Senegal hosted the first Olympic event ever staged on the African continent.", "The Dakar 2026 Youth Olympic Games gathered young athletes across three host sites in Senegal. It was a first for Africa and a marker for where the movement is heading."),
  story("la28", "Looking ahead", "Road to 2028", "What's new for Los Angeles", photos.losAngeles, "Flag football, squash, cricket, lacrosse and baseball/softball join the programme.", "Los Angeles opens its third Summer Games in July 2028. Flag football and squash make Olympic debuts, while cricket, lacrosse and baseball/softball return."),
  story("marchand", "Athletes", "Paris 2024", "The week Marchand owned the pool", photos.marchand, "Four individual golds and a home crowd that roared every stroke.", "Léon Marchand won the 200m butterfly, 200m breaststroke, 200m medley and 400m medley in Paris, including two finals on the same evening."),
  story("nadeem", "Athletes", "Paris 2024", "Nadeem's 92.97 metres", photos.nadeem, "One throw rewrote the Olympic record and a nation's history.", "Arshad Nadeem's second-round javelin throw broke an Olympic record that had stood since 2008 and delivered Pakistan's first individual athletics gold."),
];

export interface HistoryMilestone { id: string; year: string; era: string; title: string; description: string }

const m = (year: string, era: string, title: string, description: string): HistoryMilestone => ({ id: year, year, era, title, description });

export const history: HistoryMilestone[] = [
  m("1896", "Origins", "The modern Games begin", "Athens hosts the first modern Olympics, championed by Pierre de Coubertin."),
  m("1900", "Origins", "Women compete", "The second modern Games, in Paris, are the first to include women athletes."),
  m("1924", "Origins", "Winter gets its own Games", "Chamonix hosts the first Olympic Winter Games."),
  m("1936", "Global reach", "Owens in Berlin", "Jesse Owens wins four golds and the torch relay makes its first appearance."),
  m("1960", "Global reach", "The first Paralympics", "Rome hosts the Games now recognised as the first Paralympics."),
  m("1964", "Global reach", "Asia hosts", "Tokyo brings the Games to Asia and broadcasts events by satellite."),
  m("1994", "Modern era", "A new winter cycle", "Lillehammer moves the Winter Games onto their own four-year rhythm."),
  m("2016", "Modern era", "The Refugee Team", "The first Refugee Olympic Team competes in Rio."),
  m("2024", "Modern era", "Parity in Paris", "Places for athletes are split equally between women and men."),
  m("2025", "Modern era", "A new president", "Kirsty Coventry becomes the first woman, and first African, to lead the IOC."),
];

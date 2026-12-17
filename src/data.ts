const img = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940`;

export const photos = [
  { id: 5137980, title: "The Dorm Room", tag: "Rooms" },
  { id: 4907197, title: "Late Night Talks", tag: "Life" },
  { id: 5158945, title: "Squad Goals", tag: "Friends" },
  { id: 4907225, title: "Bunk Bed Stories", tag: "Rooms" },
  { id: 4907190, title: "Move-in Day", tag: "Life" },
  { id: 4907208, title: "Chill Hours", tag: "Friends" },
  { id: 4907214, title: "Good Vibes Only", tag: "Friends" },
  { id: 4907232, title: "Top Bunk Club", tag: "Rooms" },
].map((p) => ({ ...p, src: img(p.id) }));

export const videos = [
  { id: 7945191, title: "Farewell Day", duration: "0:17", src: "https://videos.pexels.com/video-files/7945191/7945191-hd_1920_1080_25fps.mp4", poster: "https://images.pexels.com/videos/7945191/pexels-photo-7945191.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200" },
  { id: 7945671, title: "Dance Night", duration: "0:19", src: "https://videos.pexels.com/video-files/7945671/7945671-hd_1920_1080_25fps.mp4", poster: "https://images.pexels.com/videos/7945671/pexels-photo-7945671.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200" },
  { id: 7945680, title: "The Graduates", duration: "0:29", src: "https://videos.pexels.com/video-files/7945680/7945680-hd_1920_1080_25fps.mp4", poster: "https://images.pexels.com/videos/7945680/academic-cap-academic-degree-accomplishment-adult-7945680.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200" },
  { id: 7945675, title: "Celebration Reel", duration: "0:55", src: "https://videos.pexels.com/video-files/7945675/7945675-hd_1920_1080_25fps.mp4", poster: "https://images.pexels.com/videos/7945675/academic-cap-ceremony-director-gown-7945675.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200" },
];

export const events = [
  { date: "12 JAN", year: 2026, title: "Republic Day Flag Hoisting", place: "Hostel Courtyard", status: "past", desc: "Flag hoisting, patriotic songs and sweets for every resident." },
  { date: "14 FEB", year: 2026, title: "Hostel Cultural Night", place: "Common Hall", status: "past", desc: "Music, dance, stand-up and open mic performed by residents." },
  { date: "08 MAR", year: 2026, title: "Inter-Floor Sports Meet", place: "Main Ground", status: "upcoming", desc: "Cricket, football, kabaddi and tug of war between all floors." },
  { date: "22 MAR", year: 2026, title: "Movie Marathon Night", place: "Rooftop", status: "upcoming", desc: "Projector, popcorn and three back-to-back blockbusters." },
  { date: "05 APR", year: 2026, title: "Hostel Day & Annual Dinner", place: "Mess Hall", status: "upcoming", desc: "Awards, performances and a grand dinner for the whole hostel." },
  { date: "19 APR", year: 2026, title: "Code & Chill Hackathon", place: "Study Lounge", status: "upcoming", desc: "A 12-hour overnight hackathon with snacks and prizes." },
] as const;

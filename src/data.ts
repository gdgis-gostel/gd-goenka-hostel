/* =====================================================================
   GDGOENKA HOSTEL — ALL IMAGES / VIDEOS / EVENTS LIVE IN THIS FILE
   ---------------------------------------------------------------------
   * Every picture or video has its OWN line. Edit just that line.
   * To use your own file: put it in the  public/images  (or public/videos)
     folder and write the path like  "/images/myphoto.jpg"
   * You can also paste any web link (https://...)
   * To ADD one more: copy a whole line, paste it below, change the values.
   * To REMOVE one: delete its line.
   * (You can also add/remove photos & videos from the website itself using
     the "+ Add" button on the Photos / Videos pages.)
   ===================================================================== */

const PX = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&dpr=1&h=650&w=940`;

/* ------------------------- HOME PAGE IMAGES ------------------------- */
export const homeImages = {
  // Big background picture at the top of the Home page
  heroBackground: PX(5137980),
  // Card pictures on the Home page
  photosCard: /images/homepage hostel pic.png
  videosCard: "https://images.pexels.com/videos/7945671/pexels-photo-7945671.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200",
  eventsCard: PX(4907190),
};

/* --------------------------- PHOTOS PAGE ---------------------------- */
// { title: "name shown", tag: "filter category", src: "image path or link" }
export type Photo = { id: string; title: string; tag: string; src: string; custom?: boolean };

export const photos: Photo[] = [
  { id: "photo-1", title: "The Dorm Room",    tag: "Rooms",   src: PX(5137980) },
  { id: "photo-2", title: "Late Night Talks", tag: "Life",    src: PX(4907197) },
  { id: "photo-3", title: "Squad Goals",      tag: "Friends", src: PX(5158945) },
  { id: "photo-4", title: "Bunk Bed Stories", tag: "Rooms",   src: PX(4907225) },
  { id: "photo-5", title: "Move-in Day",      tag: "Life",    src: PX(4907190) },
  { id: "photo-6", title: "Chill Hours",      tag: "Friends", src: PX(4907208) },
  { id: "photo-7", title: "Good Vibes Only",  tag: "Friends", src: PX(4907214) },
  { id: "photo-8", title: "Top Bunk Club",    tag: "Rooms",   src: PX(4907232) },
  // { id: "photo-9", title: "My New Photo", tag: "Life", src: "/images/my-photo.jpg" },
];

/* --------------------------- VIDEOS PAGE ---------------------------- */
// { title, duration text, src: video file/link (.mp4), poster: thumbnail image }
export type Video = { id: string; title: string; duration: string; src: string; poster?: string; custom?: boolean };

export const videos: Video[] = [
  { id: "video-1", title: "Farewell Day",     duration: "0:17", src: "https://videos.pexels.com/video-files/7945191/7945191-hd_1920_1080_25fps.mp4", poster: "https://images.pexels.com/videos/7945191/pexels-photo-7945191.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200" },
  { id: "video-2", title: "Dance Night",      duration: "0:19", src: "https://videos.pexels.com/video-files/7945671/7945671-hd_1920_1080_25fps.mp4", poster: "https://images.pexels.com/videos/7945671/pexels-photo-7945671.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200" },
  { id: "video-3", title: "The Graduates",    duration: "0:29", src: "https://videos.pexels.com/video-files/7945680/7945680-hd_1920_1080_25fps.mp4", poster: "https://images.pexels.com/videos/7945680/academic-cap-academic-degree-accomplishment-adult-7945680.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200" },
  { id: "video-4", title: "Celebration Reel", duration: "0:55", src: "https://videos.pexels.com/video-files/7945675/7945675-hd_1920_1080_25fps.mp4", poster: "https://images.pexels.com/videos/7945675/academic-cap-ceremony-director-gown-7945675.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200" },
  // { id: "video-5", title: "My New Video", duration: "1:00", src: "/videos/my-video.mp4", poster: "/images/my-video-thumb.jpg" },
];

/* --------------------------- EVENTS PAGE ---------------------------- */
// status: "upcoming" or "past"
export const events = [
  { date: "12 JAN", year: 2026, title: "Republic Day Flag Hoisting", place: "Hostel Courtyard", status: "past",     desc: "Flag hoisting, patriotic songs and sweets for every resident." },
  { date: "14 FEB", year: 2026, title: "Hostel Cultural Night",      place: "Common Hall",      status: "past",     desc: "Music, dance, stand-up and open mic performed by residents." },
  { date: "08 MAR", year: 2026, title: "Inter-Floor Sports Meet",    place: "Main Ground",      status: "upcoming", desc: "Cricket, football, kabaddi and tug of war between all floors." },
  { date: "22 MAR", year: 2026, title: "Movie Marathon Night",       place: "Rooftop",          status: "upcoming", desc: "Projector, popcorn and three back-to-back blockbusters." },
  { date: "05 APR", year: 2026, title: "Hostel Day & Annual Dinner", place: "Mess Hall",        status: "upcoming", desc: "Awards, performances and a grand dinner for the whole hostel." },
  { date: "19 APR", year: 2026, title: "Code & Chill Hackathon",     place: "Study Lounge",     status: "upcoming", desc: "A 12-hour overnight hackathon with snacks and prizes." },
] as const;


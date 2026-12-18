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
  photosCard: "/images/homepage-hostel-pic.png",
  videosCard: "https://images.pexels.com/videos/7945671/pexels-photo-7945671.jpeg?auto=compress&cs=tinysrgb&fit=crop&...",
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
// date: "YYYY-MM-DD"  (the website sorts events by date automatically,
// and marks them Upcoming / Past by itself based on today's date)
// place is optional — delete it if you don't need it.
export type HostelEvent = { date: string; title: string; desc: string; place?: string };

export const events: HostelEvent[] = [
  { date: "2026-12-25", title: "Christmas",      desc: "Christmas celebration with the whole hostel family." },
  { date: "2026-12-31", title: "Farewell",       desc: "A farewell evening to remember — memories, music and goodbyes." },
  { date: "2027-01-01", title: "New Year",       desc: "Welcoming the new year together." },
  { date: "2027-01-14", title: "Uttarayan",      desc: "Kite flying, til-gud and festival fun on the terrace." },
  { date: "2027-01-26", title: "Republic Day",   desc: "Flag hoisting, patriotic songs and celebration." },
  // { date: "2027-02-14", title: "My New Event", desc: "Short description", place: "Common Hall" },
];

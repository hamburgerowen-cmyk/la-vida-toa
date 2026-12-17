/* =====================================================================
   la vida toa — SITE CONTENT
   ---------------------------------------------------------------------
   This is the one file to edit when you want to change what the site
   shows: contact details, form connections, cities, portfolio pieces,
   and the team. You don't need to touch the HTML or CSS for any of it.

   Images: put files in /assets/img/ (or /assets/media/ for video) and
   write the path in quotes, e.g. image: "assets/img/ba-santelmo.jpg".
   Leave image as "" to show a labelled placeholder instead.
   ===================================================================== */

window.TOA = {

  /* ---------- Contact & social ---------- */
  contact: {
    email: "lavidatoa.co@gmail.com",
    instagram: "lavida.toa",          // without the @
    tiktok: "",                       // e.g. "lavida.toa" — leave "" to hide
    phone: "",                        // e.g. "+1 (555) 000-0000" — leave "" to hide
    location: "Buenos Aires · Lisbon · Barcelona"
  },

  /* ---------- Form connections (Web3Forms) ----------
     Paste your Web3Forms access key below (web3forms.com sends it to the
     email you sign up with). All three forms use the same key and arrive
     in that inbox, each with its own subject line.
     While the key is "", the forms DO NOT submit anywhere: the site says so
     and offers to send the answers by email instead. */
  forms: {
    web3formsKey: "d3b65528-aa93-4833-adb9-2de287161cbd",   // Web3Forms form "la vida toa website" (lavidatoa.co@gmail.com)
    fromName: "la vida toa website"
  },

  /* ---------- Hero media (homepage) ----------
     video: an .mp4 (muted, short loop, ideally under 8 MB).
     poster/image: a still shown while video loads, or on its own. */
  hero: {
    video: "",
    image: "assets/img/hero-dolomites.jpg"
  },

  /* ---------- Network: cities ----------
     status: "established" (operating market) or "developing".
     lat/lon: decimal degrees (look up the city on Google Maps).
     label: "left" puts the map label on the left of the dot (use it when
     two cities sit close together). Leave it out for the default (right).
     To add a city, copy one block, change the values, save. */
  cities: [
    {
      id: "buenos-aires",
      name: "Buenos Aires",
      country: "Argentina",
      lat: -34.60, lon: -58.38,
      status: "developing",
      season: "Spring 2027",
      note: "Our founding city. Creators on the ground January to May, with trips across South America.",
      image: "assets/img/city-buenos-aires.jpg"
    },
    {
      id: "lisbon",
      name: "Lisbon",
      country: "Portugal",
      lat: 38.72, lon: -9.14,
      label: "left",
      status: "developing",
      season: "Spring 2027",
      note: "Creators arriving in February for the spring semester.",
      image: "assets/img/city-lisbon.jpg"
    },
    {
      id: "barcelona",
      name: "Barcelona",
      country: "Spain",
      lat: 41.39, lon: 2.17,
      status: "developing",
      season: "Spring 2027",
      note: "Creators on the ground January to May.",
      image: "assets/img/city-barcelona.jpg"
    }
  ],

  /* ---------- Our Work: portfolio ----------
     category: one of "destinations", "hospitality" (stays, food and drink),
               or "experiences" (activities and lifestyle).
     type: "video" or "photo".  shape: "tall" (9:16), "wide" (16:9) or "square".
     link: optional URL (e.g. the Instagram post) — leave "" for none.
     poster: optional still image shown before a video starts.
     placeholder: true shows an entry as a labelled stand-in (none right now). */
  work: [
    { title: "Travel edit", city: "London · Singapore · Mexico City", category: "destinations", type: "video", shape: "tall", image: "assets/media/travel-edit.mp4", poster: "assets/img/travel-edit-poster.jpg", link: "", placeholder: false },
    { title: "Sunset over the rooftops", city: "Gracy’s Super Club · Valletta, Malta", category: "hospitality", type: "photo", shape: "wide", image: "assets/img/gracys-dome-sunset.jpg", link: "", placeholder: false },
    { title: "Above the lake", city: "Dolomites, Italy", category: "destinations", type: "photo", shape: "square", image: "assets/img/dolomites-valley.jpg", link: "", placeholder: false },
    { title: "Sunset over the Pacific", city: "Lima, Peru", category: "hospitality", type: "photo", shape: "wide", image: "assets/img/peru-sunset.jpg", link: "", placeholder: false },
    { title: "Alps trip", city: "The Alps", category: "experiences", type: "video", shape: "tall", image: "assets/media/alps-trip.mp4", poster: "assets/img/alps-trip-poster.jpg", link: "", placeholder: false },
    { title: "Wheels up", city: "Houston, Texas", category: "experiences", type: "photo", shape: "wide", image: "assets/img/houston-jet.jpg", link: "", placeholder: false },
    { title: "Breakfast at Tsukiji", city: "Tsukiji Fish Market, Tokyo", category: "hospitality", type: "photo", shape: "square", image: "assets/img/tsukiji-sushi.jpg", link: "", placeholder: false },
    { title: "Galleria Umberto I", city: "Naples, Italy", category: "destinations", type: "photo", shape: "square", image: "assets/img/napoli-galleria.jpg", link: "", placeholder: false },
    { title: "Tandem paragliding over Albania", city: "With a two-pilot local crew · Albania", category: "experiences", type: "video", shape: "wide", image: "assets/media/albania-paragliding.mp4", poster: "assets/img/albania-paragliding-poster.jpg", link: "", placeholder: false },
    { title: "Lunch with a view of the bay", city: "Pompeii, Italy", category: "hospitality", type: "photo", shape: "wide", image: "assets/img/pompeii-terrace.jpg", link: "", placeholder: false },
    { title: "Villa del Balbianello from the water", city: "Lake Como, Italy", category: "destinations", type: "photo", shape: "square", image: "assets/img/lake-como-balbianello.jpg", link: "", placeholder: false },
    { title: "Singapore Slings at the Long Bar", city: "Raffles Hotel, Singapore", category: "hospitality", type: "photo", shape: "wide", image: "assets/img/raffles-long-bar.jpg", link: "", placeholder: false },
    { title: "Travel edit: Singapore and Tokyo", city: "Singapore · Tokyo", category: "experiences", type: "video", shape: "tall", image: "assets/media/travel-edit-2.mp4", poster: "assets/img/travel-edit-2-poster.jpg", link: "", placeholder: false },
    { title: "Mediterranean summer", city: "Spain · Croatia · Bosnia", category: "experiences", type: "video", shape: "tall", image: "assets/media/summer-edit.mp4", poster: "assets/img/summer-edit-poster.jpg", link: "", placeholder: false }
  ],

  /* ---------- About: team ----------
     Order spells T-O-A: the first letter of each first name is highlighted.
     from: hometown.  now: a short note shown under it (leave "" to hide). */
  team: [
    { name: "Tristan Blabey", role: "Co-founder", from: "Dallas, Texas", now: "Studying in Buenos Aires", image: "assets/img/team-tristan.jpg" },
    { name: "Owen Hamburger", role: "Co-founder", from: "Boston, Massachusetts", now: "Studying in Buenos Aires", image: "assets/img/team-owen.jpg" },
    { name: "Andreas Duic", role: "Co-founder", from: "Chicago, Illinois", now: "Studying in Buenos Aires", image: "assets/img/team-andreas.jpg" }
  ]
};

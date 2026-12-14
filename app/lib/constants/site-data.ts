import { Event } from "@prisma/client";

// Hard-coded snapshot of the Railway DB (taken 2026-12-14) while the backend is offline.

export const siteIsLive = false;

export const siteContent: Record<string, string> = {
  hero_label: "",
  about_body_1:
    "The Iron Roses are a queer-femme fronted punk band based along the East Coast, performing worldwide with a sound that weaves together punk, ska, reggae, and hip hop into something that manages to be furious and joyful at the same time. The six-piece released their self-titled debut album in 2022, followed by the Agitpop EP in September 2025, with a new LP on the way.",
  about_body_2:
    "What sets the Iron Roses apart is their refusal to choose between anger and melody. Their songs are protest anthems with hooks, politically charged without being abrasive, and deeply personal without being self-indulgent. With relentless worldwide touring, a devoted and growing fanbase, and new music on the horizon, the band shows no signs of slowing down. For anyone who believes punk still has something urgent to say — the Iron Roses are delivering exactly that.",
  tour_heading: "On The Road",
  mailing_heading: "Stay in the Loop",
  mailing_subtext: "New shows, new music, no spam. Just the Roses.",
  about_stat_shows: "200+",
  about_stat_years: "4",
  about_stat_albums: "3",
  about_stat_cities: "120+",
  announcement_text: 'New LP "Molotov Nights" — Coming Soon — August 6th 2026!',
  listen_album_title: "Molotov Nights",
  about_heading_line_1: "Forged in",
  about_heading_line_2: "Noise & Grace",
  listen_physical_text: "Order now at ironroses161.com",
  listen_album_subtitle:
    "The new LP — Coming soon — Pre-save on your platform of choice",
};

const event = (
  id: string,
  date: string,
  city: string,
  venue: string,
  ticketUrl: string | null,
): Event => ({
  id,
  date: new Date(`${date}T00:00:00.000Z`),
  city,
  venue,
  ticketUrl,
  soldOut: false,
  createdAt: new Date("2026-04-21T00:00:00.000Z"),
  updatedAt: new Date("2026-04-21T00:00:00.000Z"),
});

export const events: Event[] = [
  event(
    "cmo94iof4000obe7q27rlrz24",
    "2026-06-19",
    "Washington, DC",
    "Union Stage",
    "https://www.unionstagepresents.com/shows/subhumans-19-jun",
  ),
  event(
    "cmo94jzmg000pbe7q60351zs3",
    "2026-06-20",
    "Richmond, VA",
    "Richmond Music Hall",
    "https://www.etix.com/ticket/p/47993916/subhumans-wtotal-chaos-and-noogy-richmond-richmond-music-hall?clickref=1110l3QQpEzN",
  ),
  event(
    "cmo94kusg000qbe7qyvavxcg6",
    "2026-06-21",
    "Norfolk, VA",
    "The Taphouse Grill",
    "https://www.eventbrite.com/e/subhumans-iron-roses-at-taphouse-norfolk-tickets-1985964338798?aff=aff0bandsintown&bit_userid=106134564&comeFrom=2060&artist_event_id=108154696",
  ),
  event(
    "cmo94lo13000rbe7q33j1skxj",
    "2026-06-22",
    "Carrboro, NC",
    "Cat's Cradle",
    "https://www.etix.com/ticket/p/31135480/subhumanswith-the-iron-roses-carrboro-cats-cradle?clickref=1110l3QQpKKw",
  ),
  event(
    "cmo94o47w000wbe7qyxvper5v",
    "2026-06-23",
    "Wilmington, NC",
    "Reggie's 42nd Street Tavern",
    "https://www.eventbrite.com/e/subhumans-with-iron-roses-and-tbd-tickets-1985868995624?aff=aff0bandsintown&bit_userid=106134564&comeFrom=2060&artist_event_id=108154969",
  ),
  event(
    "cmo94oueb000xbe7qe8xnwdcs",
    "2026-06-24",
    "Columbia, SC",
    "New Brookland Tavern",
    "https://www.bandsintown.com/t/108155012?came_from=2060&user_id=106134564&utm_medium=web&utm_source=artist_page&utm_campaign=ticket",
  ),
  event(
    "cmo94pnmd000ybe7qtuplv1lp",
    "2026-06-25",
    "Atlanta, GA",
    "The Masquerade",
    "https://www.ticketmaster.com/event/0E00647AD191E2A9?utm_medium=affiliate&irgwc=1&afsrc=1&clickid=02QSn%3AzayxyZRGqW47wKF2ZFUku3aa1HPWvt1Y0&camefrom=CFC_BUYAT_219208&impradid=219208&REFERRAL_ID=tmfeedbuyat219208&wt.mc_id=aff_BUYAT_219208&utm_source=219208-Bandsintown&impradname=Bandsintown&ircid=4272",
  ),
  event(
    "cmo94qd4f000zbe7qrvsfqw9k",
    "2026-06-26",
    "Jacksonville, FL",
    "Jack Rabbits",
    "https://www.etix.com/ticket/p/47986781/subhumans-with-the-iron-roses-jacksonville-jack-rabbits-live?clickref=1110l3QQq5W9",
  ),
  event(
    "cmo94rxjq0010be7qsyt5avyr",
    "2026-06-27",
    "West Palm Beach, FL",
    "Respectable Street",
    "https://www.ticketweb.com/event/subhumans-in-west-palm-beach-respectable-street-tickets/14810073?utm_medium=affiliate&irgwc=1&afsrc=1&clickid=02QSn%3AzayxyZRGqW47wKF2ZFUku3aaQmPWvt1Y0&camefrom=CFC_BUYAT_219208&impradid=219208&REFERRAL_ID=tmfeedbuyat219208&wt.mc_id=aff_BUYAT_219208&utm_source=219208-Bandsintown&impradname=Bandsintown&ircid=4272",
  ),
  event(
    "cmo94sw5o0011be7qgkovmych",
    "2026-06-28",
    "Orlando, FL",
    "Will's Pub",
    "bandsintown.com/t/108155069?came_from=2060&user_id=106134564&utm_medium=web&utm_source=artist_page&utm_campaign=ticket",
  ),
  event(
    "cmo94tied0012be7qs2mqrv2e",
    "2026-06-29",
    "Tampa, FL",
    "Crowbar",
    "https://www.bandsintown.com/t/108155084?came_from=2060&user_id=106134564&utm_medium=web&utm_source=artist_page&utm_campaign=ticket",
  ),
  event(
    "cmo94ueh90013be7qt3yee9is",
    "2026-09-26",
    "Dallas, TX",
    "Lost Evenings IX 2026",
    "https://www.bandsintown.com/t/1038224581?came_from=2060&user_id=106134564&utm_medium=web&utm_source=artist_page&utm_campaign=ticket",
  ),
  event(
    "cmo94vcr00014be7qna53jc6m",
    "2026-10-10",
    "Graz, Austria",
    "Erntepunk Fest 2026",
    "bandsintown.com/t/108270019?came_from=2060&user_id=106134564&utm_medium=web&utm_source=artist_page&utm_campaign=ticket",
  ),
  event(
    "cmo94wqvy0015be7qmbpm7jqy",
    "2026-10-22",
    "Berlin, Germany",
    "Female-Fronted Is Not a Genre - Punk & HC Festival 2026",
    "bandsintown.com/t/107959183?came_from=2060&user_id=106134564&utm_medium=web&utm_source=artist_page&utm_campaign=ticket",
  ),
];

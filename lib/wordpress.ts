import type { StaticImageData } from "next/image";
import admags from "@/public/work/admags.webp";
import mustapha from "@/public/work/au-mustapha.webp";
import hair from "@/public/work/peculiar-hair.webp";
import legal from "@/public/work/legal-co.webp";
import posh from "@/public/work/posh-wash.webp";

type WordPressSite = { name: string; tag: string; text: string; live: string; image: StaticImageData };

// The first two are shown bigger than the rest
export const wordpressSites: WordPressSite[] = [
  {
    name: "A.U. Mustapha & Co",
    tag: "Law firm, Nigeria",
    text: "Practice areas, attorney profiles, publications and FAQs, built in Elementor.",
    live: "https://aumustapha.com",
    image: mustapha,
  },
  {
    name: "ADMAGS Integrated Services",
    tag: "Gas and power engineering, Nigeria",
    text: "Service pages, a project gallery and a quote request form.",
    live: "https://admagsintegratedservices.com",
    image: admags,
  },
  {
    name: "The Legal Co.",
    tag: "Law firm, Lagos",
    text: "Practice area pages, legal articles and Calendly booking.",
    live: "https://thelegalco.org",
    image: legal,
  },
  {
    name: "Posh Wash Drycleaners",
    tag: "Dry cleaners, Abuja",
    text: "Pickup request form, WhatsApp chat and a full PDF price list.",
    live: "https://poshwashdrycleaner.com",
    image: posh,
  },
  {
    name: "My Peculiar Hair",
    tag: "Online store, Lagos",
    text: "WooCommerce store for wigs and hair extensions, with a hair revamp page.",
    live: "https://mypeculiarhair.com",
    image: hair,
  },
];

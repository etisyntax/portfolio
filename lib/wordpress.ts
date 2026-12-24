import type { StaticImageData } from "next/image";
import hair from "@/public/work/peculiar-hair.webp";
import legal from "@/public/work/legal-co.webp";
import posh from "@/public/work/posh-wash.webp";

type WordPressSite = { name: string; tag: string; text: string; live: string; image: StaticImageData };

export const wordpressSites: WordPressSite[] = [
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

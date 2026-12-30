import { Anek_Devanagari, Anek_Latin } from "next/font/google";

export const latin = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anek", display: "swap" });

// English pages use two Devanagari words, so they load one weight, late.
export const devaWords = Anek_Devanagari({ subsets: ["devanagari"], weight: "600", variable: "--font-deva", display: "swap", preload: false });

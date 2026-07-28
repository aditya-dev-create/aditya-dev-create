import './globals.css';
import type { Metadata } from 'next';
import { Cinzel, Cormorant_Garamond, Caveat } from 'next/font/google';
const cinzel=Cinzel({subsets:['latin'],variable:'--font-cinzel'}); const cormorant=Cormorant_Garamond({subsets:['latin'],weight:['400','500','600','700'],variable:'--font-cormorant'}); const hand=Caveat({subsets:['latin'],variable:'--font-hand'});
export const metadata: Metadata={title:'The Enchanted Book of Us',description:'A cinematic magical love storybook with chapters, memories, voice notes, and an admin studio.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${cinzel.variable} ${cormorant.variable} ${hand.variable}`}>{children}</body></html>}

'use client';
import dynamic from 'next/dynamic';
const MagicalExperience=dynamic(()=>import('@/components/MagicalExperience'),{ssr:false,loading:()=> <div className="grid min-h-screen place-items-center bg-black text-gold">Summoning the enchanted book...</div>});
export default function Page(){return <MagicalExperience/>}

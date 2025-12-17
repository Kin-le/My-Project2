//with some help from ai to get started here i add connection to login and register pages
//and basic layout for landing page and add some styling and some guide 

import Image from "next/image";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';


export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#09090b] text-white">

      {/* --- Main Content/Hero Section --- */}
      <main className="flex-1 flex items-center justify-center">
        <section className="container flex flex-col items-center justify-center gap-6 pb-8 pt-6 md:py-12 lg:py-24">
          
          {/* Header Text: White and Muted Zinc */}
          <div className="flex flex-col items-center justify-center text-center space-y-4">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tighter md:text-5xl lg:text-6xl text-white">
              Welcome to My Project 2
            </h1>
            <p className="max-w-[600px] text-zinc-400 md:text-xl">
              A modern, type-safe application built with Next.js, Tailwind CSS, and Shadcn UI components.
              Owner "Kenley Endrano"
            </p>
          </div>

          {/* Card: Dark background with Purple Border and Glow */}
          <div className="flex justify-center mt-8">
            <Card className="w-[380px] bg-[#121214] border border-[#a855f7]/30 shadow-2xl shadow-purple-900/20 rounded-2xl">
              <CardHeader className="text-center pt-8">
                <CardTitle className="text-xl font-bold text-white">Get Started</CardTitle>
                <CardDescription className="text-zinc-500">
                  Login or Create a new account.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col space-y-4 pb-8">
                {/* Main Action Button: Bright Purple */}
                <Link href="/register" passHref className="w-full">
                  <Button 
                    className="w-full bg-[#a855f7] hover:bg-[#9333ea] text-white font-bold h-12 transition-all" 
                    size="lg"
                  >
                    Go to Register
                  </Button>
                </Link>
                
                {/* Secondary Action: Link style with purple hover */}
                <Link href="/login" passHref className="w-full">
                  <Button 
                    variant="ghost" 
                    className="w-full text-zinc-400 hover:text-[#a855f7] hover:bg-[#a855f7]/10 h-12" 
                    size="lg"
                  >
                    Log In
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Bottom Corner Logo */}
      <div className="fixed bottom-8 left-8">
        <div className="h-10 w-10 bg-black rounded-full flex items-center justify-center text-[#a855f7] font-black border border-[#a855f7]/50 shadow-[0_0_10px_rgba(168,85,247,0.2)]">
          N
        </div>
      </div>
    </div>
  );
}
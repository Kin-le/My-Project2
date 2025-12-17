
'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

import { API_BASE } from '@/lib/config';

import { FormEvent } from 'react';

export default function RegisterPage() {

  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleRegister(e: FormEvent) {
    e.preventDefault();
    setError('');


    const res = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.message || 'Register failed');
      return;
    }

    router.push('/login');
  }


  return (

    <div className="flex items-center justify-center h-screen bg-[#09090b] text-white">
      {/* Card: Dark bg, thin purple border, and a purple shadow glow */}
      <Card className="w-full max-w-sm p-6 bg-[#121214] border border-[#a855f7]/30 shadow-2xl shadow-purple-900/20 rounded-xl">
        <CardContent className="pt-0">
          {/* Heading: Bright Purple */}
          <h1 className="text-2xl font-bold mb-6 text-[#a855f7]">Register</h1>
          
          <form onSubmit={handleRegister} className="space-y-4">
            <Input 
              placeholder="Username" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              // Input: Dark gray background with subtle focus ring
              className="bg-[#1c1c1f] border-zinc-800 focus-visible:ring-[#a855f7] text-white placeholder:text-zinc-500 h-11"
            />
            <Input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="bg-[#1c1c1f] border-zinc-800 focus-visible:ring-[#a855f7] text-white placeholder:text-zinc-500 h-11"
            />
            
            {error && <p className="text-red-400 text-sm font-medium">{error}</p>}
            
            {/* Button: Main Purple Theme */}
            <Button 
              className="w-full bg-[#a855f7] hover:bg-[#9333ea] text-white font-bold h-11 transition-all" 
              type="submit"
            >
              Register
            </Button>
          </form>

          <Button 
            variant="link" 
            className="mt-4 w-full text-zinc-400 hover:text-[#a855f7] text-sm" 
            onClick={() => router.push('/login')}
          >
            Back to Login
          </Button>
        </CardContent>
      </Card>

      {/* Footer Logo: Matching Purple Accent */}
      <div className="fixed bottom-8 left-8">
        <div className="h-10 w-10 bg-black rounded-full flex items-center justify-center text-[#a855f7] font-black border border-[#a855f7]/50 shadow-[0_0_10px_rgba(168,85,247,0.2)]">
          N
        </div>
      </div>
    </div>

  );

}
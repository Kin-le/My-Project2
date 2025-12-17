'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { saveToken } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

import { API_BASE } from '@/lib/config';

import { FormEvent } from 'react';

export default function LoginPage() {

  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError('');

    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || 'Login failed');
      return;
    }

    saveToken(data.accessToken);
    router.push('/dashboard');
  }

  return (
    <div className="flex items-center justify-center h-screen bg-[#09090b] text-white">
      <Card className="w-full max-w-sm p-6 bg-[#121214] border-zinc-800 shadow-2xl shadow-purple-900/20">
        <CardContent className="pt-0">
          <h1 className="text-2xl font-bold mb-6 text-[#a855f7]">Login</h1>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <Input 
              placeholder="Username" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              className="bg-[#1c1c1f] border-zinc-800 focus-visible:ring-purple-600 text-white placeholder:text-zinc-500"
            />
            <Input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="bg-[#1c1c1f] border-zinc-800 focus-visible:ring-purple-600 text-white placeholder:text-zinc-500"
            />
            
            {error && <p className="text-red-400 text-sm font-medium">{error}</p>}
            <Button 
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold transition-all" 
              type="submit"
            >
              Login
            </Button>
          </form>
          <Button 
            variant="link" 
            className="mt-4 w-full text-zinc-400 hover:text-purple-400" 
            onClick={() => router.push('/register')}
          >
            Create an account
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
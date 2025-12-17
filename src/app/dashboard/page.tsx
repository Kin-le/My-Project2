"use client";
import { getToken } from "@/lib/auth";
import { jwtDecode } from "jwt-decode";
import React, { useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface JwtPayload {
  sub: number; username: string; role: string; exp: number; iat: number;
}

export default function DashboardHome() {

  const token = getToken();
  let username = 'Guest';

  if (token) {
    try {
      const decoded = jwtDecode<JwtPayload>(token);

      if (decoded.username) {
        username = decoded.username;
      }
    } catch (e) {
      console.error("Token decoding failed:", e);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#09090b] text-white p-6">
      <Card className="w-full max-w-2xl bg-[#121214] border-2 border-[#a855f7] shadow-[0_0_30px_rgba(168,85,247,0.2)] rounded-2xl">
        <CardContent className="p-12 space-y-10">
          <div className="text-center md:text-left">
            <h1 className="text-sm uppercase tracking-[0.3em] text-[#a855f7] font-semibold mb-2">
              User Dashboard
            </h1>
            <h2 className="text-6xl md:text-7xl font-black tracking-tight">
              <span className="text-zinc-400">Welcome,</span> <br className="md:hidden" />
              <span className="text-[#a855f7] drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                {username}
              </span>
            </h2>
          </div>

          {token && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest">
                  Your Bearer Token
                </p>
              </div>
              
              <div className="relative">
                {/* Token rectangle matching input field design */}
                <div className="w-full bg-[#1c1c1f] border border-zinc-800 rounded-xl p-6 shadow-inner">
                  <pre className="text-xs leading-relaxed text-zinc-400 break-all font-mono whitespace-pre-wrap">
                    {token}
                  </pre>
                </div>
                <div className="absolute inset-y-0 left-0 w-1.5 bg-[#a855f7] rounded-l-xl"></div>
              </div>
              
              <p className="text-sm text-zinc-600 italic text-center">
                Session verified.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
      
      <div className="fixed bottom-10 left-10 scale-125">
        <div className="h-10 w-10 bg-black rounded-full flex items-center justify-center text-[#a855f7] font-black border-2 border-[#a855f7] shadow-[0_0_15px_rgba(168,85,247,0.4)]">
          N
        </div>
      </div>
    </div>
  );
}
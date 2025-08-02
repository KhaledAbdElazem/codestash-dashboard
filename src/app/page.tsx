'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.push('/dashboard');
  }, [router]);

  return (
    <div className="min-h-screen bg-cyber-dark flex items-center justify-center">
      <div className="text-center">
        <div className="text-4xl mb-4 text-cyber-blue">🚀</div>
        <h1 className="text-2xl font-cyber text-cyber-blue mb-2">CodeStash Dashboard</h1>
        <p className="text-cyber-green font-mono">Redirecting to dashboard...</p>
        <div className="mt-4">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-2 border-cyber-blue border-t-transparent"></div>
        </div>
      </div>
    </div>
  );
}

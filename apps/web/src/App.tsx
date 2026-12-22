import { useEffect, useState } from 'react';

interface AppInfo {
  name: string;
  description: string;
  time: string;
}

export function App() {
  const [info, setInfo] = useState<AppInfo | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch('/api/v1/info')
      .then((response) => (response.ok ? (response.json() as Promise<AppInfo>) : null))
      .then((data) => {
        if (!cancelled && data) {
          setInfo(data);
        }
      })
      .catch(() => {
        // API optional: the cashier shell still renders without the backend.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 p-6 text-slate-900">
      <h1 className="text-3xl font-semibold tracking-tight">Racik</h1>
      <p className="text-base text-slate-600">Layar kasir — segera hadir</p>
      {info ? (
        <p className="text-xs text-slate-400">
          {info.name} · {info.time}
        </p>
      ) : null}
    </main>
  );
}

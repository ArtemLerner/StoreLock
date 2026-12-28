import { HealthSchema } from '@app/shared';
import { useQuery } from '@tanstack/react-query';
import AppRouter from "./router/Router.tsx";

async function getHealth() {
  const res = await fetch('/api/health');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return HealthSchema.parse(await res.json());
}

export function App() {
  const { data, isPending, error } = useQuery({ queryKey: ['health'], queryFn: getHealth });

  if (isPending) return <p>Loading...</p>;
  if (error) return <p>API error: {error.message}</p>;
  return (
      <AppRouter/>
  );
}

import { useQuery } from '@tanstack/react-query'

interface HealthResponse { status: string; service: string }

async function getHealth(): Promise<HealthResponse> {
  const response = await fetch(`${import.meta.env.VITE_API_URL ?? ''}/api/v1/health`)
  if (!response.ok) throw new Error('The health endpoint did not respond.')
  return response.json() as Promise<HealthResponse>
}

export default function Home() {
  const health = useQuery({ queryKey: ['health'], queryFn: getHealth })

  return (
    <section className="welcome">
      <p className="section-label">Phase 1 scaffold</p>
      <h1>Global Mobility Analyzer</h1>
      <p>Repository, frontend shell, mock API, and service infrastructure are ready for the design phase.</p>
      {health.isPending && <p role="status">Checking service status...</p>}
      {health.isError && <p role="alert">Health check failed. Check the API or mock worker.</p>}
      {health.isSuccess && <p role="status">{health.data.service}: {health.data.status}</p>}
    </section>
  )
}

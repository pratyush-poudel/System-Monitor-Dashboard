const baseUrl = import.meta.env.VITE_API_URL ?? ''

async function fetchJson(path) {
  const url = `${baseUrl}${path}`
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`)
  }
  return res.json()
}

export async function fetchSystemMetrics() {
  const [cpu, ram, disk, battery] = await Promise.all([
    fetchJson('/api/system/cpu'),
    fetchJson('/api/system/ram'),
    fetchJson('/api/system/disk'),
    fetchJson('/api/system/battery'),
  ])
  return { cpu, ram, disk, battery }
}

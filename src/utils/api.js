export async function getJSON(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Error ${res.status} al consultar ${url}`)
  return res.json()
}
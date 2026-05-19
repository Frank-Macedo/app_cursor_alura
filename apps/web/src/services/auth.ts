const base = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export type LoginRequestBody = {
  user: string
  password: string
}

export type LoginResponse = {
  token: string
  user: { username: string }
}

export async function loginRequest(body: LoginRequestBody): Promise<LoginResponse> {
  const res = await fetch(`${base}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const t = await res.text()
    throw new Error(t || res.statusText || 'Falha no login')
  }
  return res.json() as Promise<LoginResponse>
}

export type RegisterRequestBody = {
  name: string
  user: string
  password: string
}

export async function registerRequest(
  body: RegisterRequestBody,
): Promise<LoginResponse> {
  const res = await fetch(`${base}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const t = await res.text()
    throw new Error(t || res.statusText || 'Não foi possível cadastrar')
  }
  return res.json() as Promise<LoginResponse>
}

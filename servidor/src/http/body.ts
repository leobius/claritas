import { ApiError } from './errors'

const SMALL_BODY_BYTES = 8_000

export type JsonObject = Readonly<Record<string, unknown>>

export async function readJson(request: Request, maxBytes = SMALL_BODY_BYTES): Promise<JsonObject> {
  const value = parse(await readText(request, maxBytes))
  if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new ApiError('texto-invalido')
  return value as JsonObject
}

async function readText(request: Request, maxBytes: number): Promise<string> {
  if (Number(request.headers.get('Content-Length') ?? 0) > maxBytes) throw new ApiError('grande-demais')
  if (!request.body) return ''
  const decoder = new TextDecoder()
  let size = 0
  let text = ''
  for await (const chunk of request.body as ReadableStream<Uint8Array>) {
    size += chunk.byteLength
    if (size > maxBytes) throw new ApiError('grande-demais')
    text += decoder.decode(chunk, { stream: true })
  }
  return text + decoder.decode()
}

function parse(text: string): unknown {
  try {
    return JSON.parse(text)
  } catch {
    throw new ApiError('texto-invalido')
  }
}

import { NextResponse } from 'next/server'

const RPC_URL = process.env.POLYGON_RPC_URL

export async function POST(req: Request) {
  if (!RPC_URL) {
    return NextResponse.json({ error: 'POLYGON_RPC_URL not configured' }, { status: 500 })
  }

  const body = await req.text()

  try {
    const res = await fetch(RPC_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    })

    const text = await res.text()
    return new NextResponse(text, {
      status: res.status,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message ?? String(err) }, { status: 502 })
  }
}

export async function GET() {
  return NextResponse.json({ message: 'RPC proxy expects POST with JSON-RPC body' })
}

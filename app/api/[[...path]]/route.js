import { NextResponse } from 'next/server'

const json = (data, status = 200) => NextResponse.json(data, { status })

export async function GET(_request, { params }) {
  const resolvedParams = await params
  const path = (resolvedParams?.path || []).join('/')

  if (path === '' || path === 'health') {
    return json({ status: 'ok', service: 'touchstone-labs', ts: new Date().toISOString() })
  }

  return json({ error: 'Not found' }, 404)
}

import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'

const uri = process.env.MONGO_URL
const dbName = process.env.DB_NAME || 'touchstone_labs'

let cachedClient = null
async function getDb() {
  if (cachedClient) return cachedClient.db(dbName)
  const client = new MongoClient(uri)
  await client.connect()
  cachedClient = client
  return client.db(dbName)
}

const json = (data, status = 200) => NextResponse.json(data, { status })

export async function GET(request, { params }) {
  const path = (params?.path || []).join('/')
  try {
    if (path === '' || path === 'health') {
      return json({ status: 'ok', service: 'touchstone-labs', ts: new Date().toISOString() })
    }
    if (path === 'leads') {
      const db = await getDb()
      const leads = await db.collection('leads').find({}).sort({ createdAt: -1 }).limit(100).toArray()
      return json({ leads: leads.map(({ _id, ...rest }) => rest) })
    }
    return json({ error: 'Not found' }, 404)
  } catch (e) {
    return json({ error: e.message }, 500)
  }
}

export async function POST(request, { params }) {
  const path = (params?.path || []).join('/')
  try {
    const body = await request.json().catch(() => ({}))

    if (path === 'contact' || path === 'leads') {
      const { name, email, challenge, company, message } = body || {}
      if (!name || !email || !challenge) {
        return json({ error: 'Missing required fields: name, email, challenge' }, 400)
      }
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      if (!emailOk) return json({ error: 'Invalid email address' }, 400)

      const db = await getDb()
      const lead = {
        id: uuidv4(),
        name: String(name).trim(),
        email: String(email).trim().toLowerCase(),
        company: company ? String(company).trim() : null,
        challenge: String(challenge),
        message: message ? String(message).trim() : null,
        createdAt: new Date().toISOString(),
        userAgent: request.headers.get('user-agent') || null,
      }
      await db.collection('leads').insertOne(lead)
      return json({ ok: true, id: lead.id, message: 'Transmission received. Our team will respond within 24 hours.' })
    }

    return json({ error: 'Not found' }, 404)
  } catch (e) {
    return json({ error: e.message }, 500)
  }
}

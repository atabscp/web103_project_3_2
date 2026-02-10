import './dotenv.js'
import { pool } from './database.js'

// 1. Create locations table
const createLocationsTable = async () => {
  const query = `
    DROP TABLE IF EXISTS events;
    DROP TABLE IF EXISTS locations;

    CREATE TABLE locations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      address VARCHAR(255),
      city VARCHAR(100),
      state VARCHAR(100),
      zip VARCHAR(20),
      image VARCHAR(500),
      description TEXT
    );
  `
  await pool.query(query)
  console.log('✅ locations table created')
}

// 2. Create events table
const createEventsTable = async () => {
  const query = `
    CREATE TABLE events (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      date DATE,
      time VARCHAR(20),
      image VARCHAR(500),
      location_id INTEGER REFERENCES locations(id) ON DELETE CASCADE
    );
  `
  await pool.query(query)
  console.log('✅ events table created')
}

// reset.js (add below your createLocationsTable / createEventsTable)
import locationData from '../data/locationData.js'
import eventData from '../data/eventData.js'

// Seed helper: insert locations, return array of new ids in the same order as locationData
const seedLocations = async (client) => {
  const insertedIds = []
  for (const loc of locationData) {
    const { rows } = await client.query(
      `INSERT INTO locations (name, address, city, state, zip, image, description)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING id`,
      [loc.name, loc.address, loc.city, loc.state, loc.zip, loc.image, loc.description]
    )
    const id = rows[0].id
    insertedIds.push(id)
    console.log(`✅ Location inserted: ${loc.name} (id=${id})`)
  }
  return insertedIds
}

// Seed helper: insert events using a map from original location index -> new DB id
const seedEvents = async (client, locationIndexToNewId) => {
  for (const ev of eventData) {
    // eventData.location_id refers to original index-based ids (1..N). Remap to fresh DB ids:
    const mappedLocationId = locationIndexToNewId[ev.location_id]
    await client.query(
      `INSERT INTO events (title, date, time, image, location_id)
       VALUES ($1,$2,$3,$4,$5)`,
      [ev.title, ev.date, ev.time, ev.image, mappedLocationId]
    )
    console.log(`✅ Event inserted: ${ev.title} (location_id=${mappedLocationId})`)
  }
}

// Call this from your reset() after creating tables
const seedAll = async () => {
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    console.log('🌱 Seeding data...')

    // 1) Insert locations and build a remap from dataset index -> new id
    const newIdsInOrder = await seedLocations(client)
    // dataset uses 1-based location_id; build lookup object: {1: newIdsInOrder[0], 2: newIdsInOrder[1], ...}
    const locationIndexToNewId = Object.fromEntries(
      newIdsInOrder.map((id, idx) => [idx + 1, id])
    )

    // 2) Insert events with remapped location ids
    await seedEvents(client, locationIndexToNewId)

    await client.query('COMMIT')
    console.log('🎉 Seeding complete')
  } catch (err) {
    await client.query('ROLLBACK')
    console.error('❌ Seeding failed:', err)
    throw err
  } finally {
    client.release()
  }
}


// Run both
const reset = async () => {
  try {
    await createLocationsTable()
    await createEventsTable()
    await seedAll()
    console.log('✅ Database reset complete')
    process.exit(0)
  } catch (err) {
    console.error('❌ Error resetting database:', err)
    process.exit(1)
  }
}

reset()
import { pool } from "../config/database.js";
// Controller to fetch all events
const getAllEvents = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM events ORDER BY id ASC');
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch events' });
    }
};

const getEventById = async (req, res) => {
  try {
    const selectQuery = `
      SELECT
        id,
        title,
        date,
        time,
        image,
        location_id AS "locationId"
      FROM events
      WHERE id = $1
    `
    const { eventId } = req.params
    const results = await pool.query(selectQuery, [eventId])

    if (results.rowCount === 0) {
      return res.status(404).json({ error: 'Event not found' })
    }

    return res.status(200).json(results.rows[0])
  } catch (error) {
    return res.status(409).json({ error: error.message })
  }
}

export const getEventsByLocationId = async (req, res) => {
    try {
        const locationId = Number(req.params.locationId)
        if (!Number.isInteger(locationId) || locationId <= 0) {
            return res.status(400).json({ error: 'locationId must be a positive integer' })
        }

        // optional pagination
        const limit = Math.min(Number(req.query.limit) || 50, 100) // cap at 100
        const offset = Number(req.query.offset) || 0

        // ensure location exists
        const loc = await pool.query('SELECT id FROM locations WHERE id = $1', [locationId])
        if (!loc.rows[0]) {
            return res.status(404).json({ error: 'Location not found' })
        }

        const { rows } = await pool.query(
            `SELECT id, title, date, time, image, location_id
             FROM events
             WHERE location_id = $1
             ORDER BY date NULLS LAST, time NULLS LAST, id ASC
             LIMIT $2 OFFSET $3`,
            [locationId, limit, offset]
        )

        return res.status(200).json(rows)
    } catch (err) {
        console.error('getEventsByLocationId error:', err)
        return res.status(500).json({ error: 'Internal server error' })
    }
}

export default { getAllEvents, getEventById, getEventsByLocationId };
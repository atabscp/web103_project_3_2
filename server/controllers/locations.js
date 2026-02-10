import { pool } from "../config/database.js";
// Controller to fetch all locations
const getAllLocations = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM locations ORDER BY id ASC');
        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch locations' });
    }
};

const getLocationById = async (req, res) => {
  try {
    const selectQuery = `
      SELECT
        id,
        name,
        address,
        city,
        state,
        zip,
        image,
        description
      FROM locations
      WHERE id = $1
    `
    const { locationId } = req.params
    const results = await pool.query(selectQuery, [locationId])

    if (results.rowCount === 0) {
      return res.status(404).json({ error: 'Location not found' })
    }

    return res.status(200).json(results.rows[0])
  } catch (error) {
    return res.status(409).json({ error: error.message })
  }
}
export default { getAllLocations, getLocationById };
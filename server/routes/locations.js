import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import LocationsController from '../controllers/locations.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const router = express.Router()

router.get('/', LocationsController.getAllLocations)

router.get('/:locationId', LocationsController.getLocationById)

export default router
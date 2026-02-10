import axios from 'axios'

const LocationsAPI = {
  async getAllLocations() {
    try {
      const response = await axios.get('/api/locations') // goes to backend via proxy
      return response.data.map(location => ({
        id: location.id,
        name: location.name,
        address: location.address,
        city: location.city,
        state: location.state,
        zip: location.zip,
        image: location.image,
        description: location.description
      }))
    } catch (error) {
      console.error('Error fetching locations:', error)
      return []
    }
  },

  async getLocationById(id) {
    try {
      const response = await axios.get(`/api/locations/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching location with id ${id}:`, error)
      return null
    }
  }
}

export default LocationsAPI
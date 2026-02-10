import axios from 'axios'

const EventsAPI = {
  async getAllEvents() {
    try {
      const response = await axios.get('/api/events') // goes to backend via proxy
      return response.data.map(event => ({
        id: event.id,
        title: event.title,
        date: event.date,
        time: event.time,
        image: event.image,
        location_id: event.location_id
      }))
    } catch (error) {
      console.error('Error fetching events:', error)
      return []
    }
  },

  async getEventById(id) {
    try {
      const response = await axios.get(`/api/events/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching event with id ${id}:`, error)
      return null
    }
  }
}

export default EventsAPI
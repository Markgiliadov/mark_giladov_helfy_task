const API_URL = 'http://localhost:4000/api/tasks'

const request = async (url, options = {}) => {
  let response
  try {
    response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error('Could not connect to the server')
  }

  if (response.status === 204) return null

  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.details ? data.details.join(', ') : data.error)
  }
  return data
}

export const getTasks = () => request(API_URL)

export const createTask = (task) =>
  request(API_URL, { method: 'POST', body: JSON.stringify(task) })

export const updateTask = (id, task) =>
  request(`${API_URL}/${id}`, { method: 'PUT', body: JSON.stringify(task) })

export const deleteTask = (id) => request(`${API_URL}/${id}`, { method: 'DELETE' })

export const toggleTask = (id) => request(`${API_URL}/${id}/toggle`, { method: 'PATCH' })

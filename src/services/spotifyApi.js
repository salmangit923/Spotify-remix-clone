import {getToken} from '../utils/auth'

const fetchWithAuth = async url => {
  const token = getToken()
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
  if (!response.ok) {
    throw new Error('API Failed')
  }
  return response.json()
}

export default fetchWithAuth

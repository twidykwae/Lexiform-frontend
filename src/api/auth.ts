// API functions for authentication

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api'

// Login user
export const loginUser = async (email, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || 'Login failed')
    }

    const data = await response.json()
    
    // Store token in localStorage
    if (data.token) {
      localStorage.setItem('authToken', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
    }
    
    return data
  } catch (error) {
    console.error('Login error:', error)
    throw error
  }
}

// Register user
export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || 'Registration failed')
    }

    const data = await response.json()
    
    // Store token in localStorage
    if (data.token) {
      localStorage.setItem('authToken', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
    }
    
    return data
  } catch (error) {
    console.error('Registration error:', error)
    throw error
  }
}

// Logout user
export const logoutUser = () => {
  localStorage.removeItem('authToken')
  localStorage.removeItem('user')
  window.location.href = '/admin/login'
}

// Get current user
export const getCurrentUser = () => {
  const userString = localStorage.getItem('user')
  return userString ? JSON.parse(userString) : null
}

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!localStorage.getItem('authToken')
}

// Get auth token
export const getAuthToken = () => {
  return localStorage.getItem('authToken')
}

// API request with auth header
export const authenticatedRequest = async (url, options = {}) => {
  const token = getAuthToken()
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
    },
  }

  const mergedOptions = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  }

  try {
    const response = await fetch(url, mergedOptions)
    
    if (response.status === 401) {
      // Token expired or invalid, redirect to login
      logoutUser()
      return
    }
    
    return response
  } catch (error) {
    console.error('API request error:', error)
    throw error
  }
}
const TOKEN_KEY = 'ct_token'
const EMAIL_KEY = 'ct_email'

export function setToken(token, email) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  if (email) localStorage.setItem(EMAIL_KEY, email)
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function getUserEmail() {
  return localStorage.getItem(EMAIL_KEY)
}

export function isLoggedIn() {
  return !!getToken()
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(EMAIL_KEY)
  window.location.href = '/'
}

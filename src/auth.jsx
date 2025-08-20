import { jwtDecode } from "jwt-decode"

export const saveTokens = ({ access, refresh }) => {
  sessionStorage.setItem('access', access);
  sessionStorage.setItem('refresh', refresh);
};

export const logout = () => {
  sessionStorage.removeItem('access');
  sessionStorage.removeItem('refresh');
};

export const isAuthenticated = () => {
  return !!sessionStorage.getItem('access');
};

export const getCurrentUser = () => {
  const token = sessionStorage.getItem('access')
  if(!token) return null
  try {
    const decoded = jwtDecode(token)
    return { id: decoded.user_id }
  } catch(e){
    return null
  }
}

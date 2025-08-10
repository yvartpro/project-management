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

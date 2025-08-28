/* const API_URL = 'http://localhost:5000';

export const getToken = () => localStorage.getItem('token');

export const fetchWithAuth = (url, options = {}) => {
    return fetch(`${API_URL}${url}`, {
        ...options,
        headers: {
            'content-type': 'application/json',
            'Authorization': `Bearer ${getToken()}`,
            ...(options.headers || {})
        }
    })
} */

export const getToken = () => localStorage.getItem('token');

export const fetchWithAuth = (url, options = {}) => {
  const token = getToken();

  return fetch(`http://localhost:5000${url}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
    
  });
};


/* eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmcmVzaCI6ZmFsc2UsImlhdCI6MTc1NTYzMTg1OSwianRpIjoiMTk5NDZlNjEtZWEzNy00ZGY0LWJiYTItNWY2MGYwOGY1OWU2IiwidHlwZSI6ImFjY2VzcyIsInN1YiI6eyJ1c2VybmFtZSI6ImFkbWluIiwicm9sZSI6ImFkbWluIn0sIm5iZiI6MTc1NTYzMTg1OSwiY3NyZiI6IjJlMTI1ZGQ0LTQxMGMtNDZhZS04NWI2LWI3MTkyMGY0M2E2NCIsImV4cCI6MTc1NTYzMjc1OX0.PV9j09rnPibSL3lpqegHgbHoKg8A6mI8d4FPXqwfNB8 */




  /* return fetch(`http://localhost:5000${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`,
      ...(options.headers || {})
    }
  }); */




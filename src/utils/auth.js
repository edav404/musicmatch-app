import { users } from '../data/mockData';

export const registerUser = (name, email, password) => {
  const userExists = users.find(user => user.email === email);
  if (userExists) {
    return { success: false, message: 'User already exists' };
  }
  const newUser = { id: users.length + 1, name, email, password, favoriteGenres: [] };
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));
  return { success: true, user: newUser };
};

export const loginUser = (email, password) => {
  const user = users.find(user => user.email === email && user.password === password);
  if (user) {
    sessionStorage.setItem('currentUser', JSON.stringify(user));
    return { success: true, user };
  }
  return { success: false, message: 'Invalid credentials' };
};

export const logoutUser = () => {
  sessionStorage.removeItem('currentUser');
};

export const getCurrentUser = () => {
  const user = sessionStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

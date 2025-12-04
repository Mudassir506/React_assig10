import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  isAuthenticated: false,
  users: [], // Store registered users locally
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signup: (state, action) => {
      const { email, password, name } = action.payload;
      const newUser = {
        id: Date.now().toString(),
        email,
        password, // In production, this should be hashed
        name,
      };
      state.users.push(newUser);
      // Don't automatically log in after signup - user needs to login
    },
    login: (state, action) => {
      const { email, password } = action.payload;
      const user = state.users.find(
        (u) => u.email === email && u.password === password
      );
      if (user) {
        state.user = { id: user.id, email: user.email, name: user.name };
        state.isAuthenticated = true;
      }
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { signup, login, logout } = authSlice.actions;
export default authSlice.reducer;


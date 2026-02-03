import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { UserState } from '../types/github';
import { fetchGitHubUser } from '../api/github';

const initialState: UserState = {
  user: null,
  isLoading: false,
  error: null,
};

export const searchUser = createAsyncThunk(
  'user/search',
  async (username: string, { rejectWithValue }) => {
    const trimmed = username.trim();
    if (!trimmed) {
      return rejectWithValue('Please enter a username');
    }
    try {
      const user = await fetchGitHubUser(trimmed);
      return user;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'An error occurred';
      return rejectWithValue(message);
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearUser: (state) => {
      state.user = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(searchUser.rejected, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.error = action.payload as string;
      });
  },
});

export const { clearUser } = userSlice.actions;
export default userSlice.reducer;

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { IUser } from '../../../types/data';

const initialState = {
  users: [] as IUser[],
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers(state, action: PayloadAction<IUser[]>) {
      state.users = action.payload;
    },
  },
});

export const { setUsers } = usersSlice.actions;

export default usersSlice.reducer;

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../../types';
import { fetchUsers } from '../../services/api';
import { AppDispatch } from '../index';

interface UserState {
  users: User[];
  filteredUsers: User[];
  loading: boolean;
  error: string | null;
  refreshing: boolean;
}

const initialState: UserState = {
  users: [],
  filteredUsers: [],
  loading: false,
  error: null,
  refreshing: false,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setRefreshing: (state, action: PayloadAction<boolean>) => {
      state.refreshing = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload;
      state.filteredUsers = action.payload;
      state.loading = false;
    },
    setRefreshedUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload;
      state.filteredUsers = action.payload;
      state.refreshing = false;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      const query = action.payload.toLowerCase();
      if (query.trim() === '') {
        state.filteredUsers = state.users;
      } else {
        state.filteredUsers = state.users.filter((user) =>
          user.name.toLowerCase().includes(query)
        );
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setLoading, setRefreshing, setError, setUsers, setRefreshedUsers, setSearchQuery, clearError } = userSlice.actions;

export const loadUsers = () => {
  return function(dispatch: AppDispatch): Promise<void> {
    dispatch(setLoading(true));
    dispatch(setError(null));
    
    return fetchUsers()
      .then((users) => {
        dispatch(setUsers(users));
      })
      .catch((error) => {
        dispatch(setError(error.message || 'Failed to load users'));
        dispatch(setLoading(false));
      });
  };
};

export const refreshUsers = () => {
  return function(dispatch: AppDispatch): Promise<void> {
    dispatch(setRefreshing(true));
    dispatch(setError(null));
    
    return fetchUsers()
      .then((users) => {
        dispatch(setRefreshedUsers(users));
      })
      .catch((error) => {
        dispatch(setError(error.message || 'Failed to refresh users'));
        dispatch(setRefreshing(false));
      });
  };
};

export default userSlice.reducer;


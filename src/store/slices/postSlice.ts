import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Post } from '../../types';
import { fetchPosts } from '../../services/api';
import { AppDispatch, RootState } from '../index';

interface PostState {
  posts: Post[];
  filteredPosts: Post[];
  page: number;
  loading: boolean;
  error: string | null;
  refreshing: boolean;
}

const initialState: PostState = {
  posts: [],
  filteredPosts: [],
  page: 1,
  loading: false,
  error: null,
  refreshing: false,
};

const postSlice = createSlice({
  name: 'posts',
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
    setPosts: (state, action: PayloadAction<{ posts: Post[]; page: number }>) => {
      const { posts: newPosts, page } = action.payload;
      
      if (page === 1) {
        state.posts = newPosts;
      } else {
        const existingIds = new Set(state.posts.map(post => post.id));
        const uniqueNewPosts = newPosts.filter(post => !existingIds.has(post.id));
        if (uniqueNewPosts.length > 0) {
          state.posts = [...state.posts, ...uniqueNewPosts];
        }
      }
      state.filteredPosts = state.posts;
      state.page = page;
      state.loading = false;
    },
    setRefreshedPosts: (state, action: PayloadAction<Post[]>) => {
      state.posts = action.payload;
      state.filteredPosts = action.payload;
      state.page = 1;
      state.refreshing = false;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      const query = action.payload.toLowerCase();
      if (query.trim() === '') {
        state.filteredPosts = state.posts;
      } else {
        state.filteredPosts = state.posts.filter((post) =>
          post.title.toLowerCase().includes(query) ||
          post.body.toLowerCase().includes(query)
        );
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setLoading, setRefreshing, setError, setPosts, setRefreshedPosts, setSearchQuery, clearError } = postSlice.actions;

export const loadPosts = (page: number, limit: number = 10) => {
  return function(dispatch: AppDispatch, getState: () => RootState): Promise<void> {
    const state = getState();
    const currentPage = state.posts.page;
    
    if (page === currentPage && page !== 1) {
      return Promise.resolve();
    }
    
    dispatch(setLoading(true));
    dispatch(setError(null));
    
    return fetchPosts(page, limit)
      .then((posts) => {
        dispatch(setPosts({ posts, page }));
      })
      .catch((error) => {
        dispatch(setError(error.message || 'Failed to load posts'));
        dispatch(setLoading(false));
      });
  };
};

export const refreshPosts = (limit: number = 10) => {
  return function(dispatch: AppDispatch): Promise<void> {
    dispatch(setRefreshing(true));
    dispatch(setError(null));
    
    return fetchPosts(1, limit)
      .then((posts) => {
        dispatch(setRefreshedPosts(posts));
      })
      .catch((error) => {
        dispatch(setError(error.message || 'Failed to refresh posts'));
        dispatch(setRefreshing(false));
      });
  };
};

export default postSlice.reducer;


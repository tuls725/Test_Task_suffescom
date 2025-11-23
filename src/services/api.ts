import { User, Post } from '../types';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';
const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

let allUsersCache: User[] | null = null;
let allPostsCache: Post[] | null = null;

export const fetchUsers = async (): Promise<User[]> => {
  try {
    if (!allUsersCache) {
      const response = await fetch(USERS_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      allUsersCache = await response.json();
    }

    if (!allUsersCache) {
      throw new Error('Failed to load users');
    }

    return allUsersCache;
  } catch (error) {
    throw error;
  }
};

export const fetchPosts = async (page: number, limit: number = 10): Promise<Post[]> => {
  try {
    if (!allPostsCache) {
      const response = await fetch(POSTS_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      allPostsCache = await response.json();
    }

    if (!allPostsCache) {
      throw new Error('Failed to load posts');
    }

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedPosts = allPostsCache.slice(startIndex, endIndex);

    return paginatedPosts;
  } catch (error) {
    throw error;
  }
};


import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  FlatList,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PostItem } from '../components/PostItem';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { ErrorView } from '../components/ErrorView';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadPosts, refreshPosts, setSearchQuery, clearError } from '../store/slices/postSlice';
import { Post, RootStackParamList } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'PostList'>;

export const PostListScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  const { posts, filteredPosts, page, loading, error, refreshing } = useAppSelector(
    (state) => state.posts
  );
  const [searchQuery, setSearchQueryLocal] = useState('');
  const isLoadingMoreRef = useRef(false);

  useEffect(() => {
    dispatch(loadPosts(1, 10));
  }, []);

  useEffect(() => {
    dispatch(setSearchQuery(searchQuery));
  }, [searchQuery, dispatch]);

  useEffect(() => {
    if (!loading) {
      isLoadingMoreRef.current = false;
    }
  }, [loading]);

  const handleLoadMore = useCallback(() => {
    if (loading || isLoadingMoreRef.current || searchQuery.trim() !== '' || refreshing) {
      return;
    }
    
    isLoadingMoreRef.current = true;
    dispatch(loadPosts(page + 1, 10));
  }, [loading, page, searchQuery, refreshing, dispatch]);

  const handleRefresh = useCallback(() => {
    dispatch(refreshPosts(10));
  }, [dispatch]);

  const handlePostPress = (post: Post) => {
    navigation.navigate('PostDetail', { post });
  };

  const handleRetry = () => {
    dispatch(clearError());
    dispatch(loadPosts(1, 10));
  };

  const renderFooter = () => {
    if (!loading || refreshing) return null;
    return <LoadingIndicator />;
  };

  if (error && posts.length === 0) {
    return <ErrorView message={error} onRetry={handleRetry} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search posts..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQueryLocal}
          autoCapitalize="none"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearchQueryLocal('')}
            style={styles.clearIcon}
          >
            <Icon name="clear" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>
      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PostItem post={item} onPress={() => handlePostPress(item)} />
        )}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.1}
        removeClippedSubviews={false}
        ListFooterComponent={renderFooter}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#007AFF']}
            tintColor="#007AFF"
          />
        }
        ListEmptyComponent={
          !loading && !refreshing && searchQuery.trim() !== '' ? (
            <View style={styles.emptyContainer}>
              <Icon name="article" size={48} color="#ccc" />
              <Text style={styles.emptyText}>No posts found</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: '#333',
  },
  clearIcon: {
    padding: 4,
  },
  listContent: {
    paddingBottom: 20,
    flexGrow: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 16,
    fontSize: 16,
    color: '#999',
  },
});


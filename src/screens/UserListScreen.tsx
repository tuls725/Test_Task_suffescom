import React, { useState, useEffect, useCallback } from 'react';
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
import { UserItem } from '../components/UserItem';
import { LoadingIndicator } from '../components/LoadingIndicator';
import { ErrorView } from '../components/ErrorView';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { loadUsers, refreshUsers, setSearchQuery, clearError } from '../store/slices/userSlice';
import { User, RootStackParamList } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'UserList'>;

export const UserListScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();
  const { users, filteredUsers, loading, error, refreshing } = useAppSelector(
    (state) => state.users
  );
  const [searchQuery, setSearchQueryLocal] = useState('');

  useEffect(() => {
    dispatch(loadUsers());
  }, []);

  useEffect(() => {
    dispatch(setSearchQuery(searchQuery));
  }, [searchQuery, dispatch]);

  const handleRefresh = useCallback(() => {
    dispatch(refreshUsers());
  }, [dispatch]);

  const handleUserPress = (user: User) => {
    navigation.navigate('UserDetail', { user });
  };

  const handleRetry = () => {
    dispatch(clearError());
    dispatch(loadUsers());
  };

  const renderFooter = () => {
    if (!loading || refreshing) return null;
    return <LoadingIndicator />;
  };

  if (error && users.length === 0) {
    return <ErrorView message={error} onRetry={handleRetry} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search users by name..."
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
        data={filteredUsers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <UserItem user={item} onPress={() => handleUserPress(item)} />
        )}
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
              <Icon name="person-off" size={48} color="#ccc" />
              <Text style={styles.emptyText}>No users found</Text>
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


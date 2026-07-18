import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {Category, RootStackParamList} from '../types';
import {fetchCategories} from '../api/categoriesApi';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'CategoryList'>;
};

export function CategoryListScreen({navigation}: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchCategories();
      setCategories(data);
    } catch {
      setError(
        'Impossible de charger les categories.\nVerifiez que Spring Boot est demarre.',
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1565C0" />
        <Text style={styles.loadingText}>Chargement des categories...</Text>
      </View>
    );

  if (error)
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={loadCategories}>
          <Text style={styles.retryText}>Reessayer</Text>
        </TouchableOpacity>
      </View>
    );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <TouchableOpacity
            style={[styles.card, {borderLeftColor: item.couleur}]}
            onPress={() =>
              navigation.navigate('SubcategoryList', {category: item})
            }>
            <Text style={[styles.cardTitle, {color: item.couleur}]}>
              {item.nom}
            </Text>
            <Text style={styles.cardDesc} numberOfLines={2}>
              {item.description}
            </Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F5F7FA'},
  list: {padding: 16},
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  cardTitle: {fontSize: 17, fontWeight: 'bold', marginBottom: 6},
  cardDesc: {fontSize: 13, color: '#546E7A', lineHeight: 18},
  center: {flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24},
  loadingText: {marginTop: 12, color: '#546E7A', fontSize: 14},
  errorText: {
    color: '#B71C1C',
    textAlign: 'center',
    fontSize: 14,
    marginBottom: 16,
  },
  retryBtn: {
    backgroundColor: '#1565C0',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: {color: '#FFFFFF', fontWeight: 'bold'},
});

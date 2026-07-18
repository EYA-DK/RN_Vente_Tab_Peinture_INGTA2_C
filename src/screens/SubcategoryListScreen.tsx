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
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Subcategory, RootStackParamList} from '../types';
import {fetchSubcategoriesByCategoryId} from '../api/categoriesApi';

type Props = NativeStackScreenProps<RootStackParamList, 'SubcategoryList'>;

export function SubcategoryListScreen({route, navigation}: Props) {
  const {category} = route.params;
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadSubcategories();
  }, [category.id]);

  const loadSubcategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchSubcategoriesByCategoryId(category.id);
      setSubcategories(data);
    } catch {
      setError(
        'Impossible de charger les sous-categories.\nVerifiez que Spring Boot est demarre.',
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={category.couleur} />
        <Text style={styles.loadingText}>Chargement des sous-categories...</Text>
      </View>
    );

  if (error)
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={loadSubcategories}>
          <Text style={styles.retryText}>Reessayer</Text>
        </TouchableOpacity>
      </View>
    );

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.banner, {backgroundColor: category.couleur}]}>
        <Text style={styles.bannerTitle}>{category.nom}</Text>
        <Text style={styles.bannerDesc}>{category.description}</Text>
      </View>
      <FlatList
        data={subcategories}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <TouchableOpacity
            style={[styles.card, {borderLeftColor: item.couleur}]}
            onPress={() =>
              navigation.navigate('ProductList', {subcategory: item})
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
  banner: {padding: 24, alignItems: 'center'},
  bannerTitle: {fontSize: 22, fontWeight: 'bold', color: '#FFFFFF'},
  bannerDesc: {
    fontSize: 13,
    color: '#FFFFFFCC',
    marginTop: 6,
    textAlign: 'center',
  },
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
  cardTitle: {fontSize: 16, fontWeight: 'bold', marginBottom: 4},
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

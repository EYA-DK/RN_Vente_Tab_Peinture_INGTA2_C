import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  Image,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Product, RootStackParamList} from '../types';
import {fetchProductsBySubcategoryId} from '../api/categoriesApi';
import {useCart} from '../context/CartContext';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductList'>;

export function ProductListScreen({route}: Props) {
  const {subcategory} = route.params;
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const {addToCart} = useCart();

  useEffect(() => {
    loadProducts();
  }, [subcategory.id]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchProductsBySubcategoryId(subcategory.id);
      setProducts(data);
    } catch {
      setError(
        'Impossible de charger les produits.\nVerifiez que Spring Boot est demarre.',
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={subcategory.couleur} />
        <Text style={styles.loadingText}>Chargement des produits...</Text>
      </View>
    );

  if (error)
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={loadProducts}>
          <Text style={styles.retryText}>Reessayer</Text>
        </TouchableOpacity>
      </View>
    );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <View style={styles.card}>
            <Image
              source={{uri: item.imageUrl}}
              style={styles.image}
              resizeMode="cover"
            />
            <View style={styles.cardContent}>
              <Text style={[styles.cardTitle, {color: subcategory.couleur}]}>
                {item.nom}
              </Text>
              <Text style={styles.cardDesc} numberOfLines={2}>
                {item.description}
              </Text>
              <Text style={styles.price}>{item.prix.toFixed(2)} TND</Text>
              <TouchableOpacity
                style={[styles.addBtn, {backgroundColor: subcategory.couleur}]}
                activeOpacity={0.8}
                onPress={() => addToCart(item)}>
                <Text style={styles.addBtnText}>Ajouter au panier</Text>
              </TouchableOpacity>
            </View>
          </View>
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
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  image: {
    width: '100%',
    height: 200,
  },
  cardContent: {padding: 16},
  cardTitle: {fontSize: 17, fontWeight: 'bold', marginBottom: 6},
  cardDesc: {fontSize: 13, color: '#546E7A', lineHeight: 18, marginBottom: 8},
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1C2B38',
  },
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
  addBtn: {
    marginTop: 10,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  addBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

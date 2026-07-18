import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import {useCart} from '../context/CartContext';
import {CartItem} from '../context/CartContext';

export function CartScreen() {
  const {items, removeFromCart, decrementQuantity, addToCart, clearCart, totalPrice} =
    useCart();

  const handleCommander = () => {
    Alert.alert(
      'Confirmer la commande',
      `Total: ${totalPrice.toFixed(2)} TND\nVoulez-vous confirmer votre commande?`,
      [
        {text: 'Annuler', style: 'cancel'},
        {
          text: 'Confirmer',
          onPress: () => {
            Alert.alert('Commande passee!', 'Merci pour votre commande.');
            clearCart();
          },
        },
      ],
    );
  };

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🛒</Text>
        <Text style={styles.emptyTitle}>Votre panier est vide</Text>
        <Text style={styles.emptyDesc}>
          Ajoutez des produits pour commencer vos achats
        </Text>
      </View>
    );
  }

  const renderItem = ({item}: {item: CartItem}) => (
    <View style={styles.card}>
      <Image
        source={{uri: item.product.imageUrl}}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.product.nom}</Text>
        <Text style={styles.cardPrice}>
          {item.product.prix.toFixed(2)} TND
        </Text>
        <View style={styles.quantityRow}>
          <TouchableOpacity
            style={styles.quantityBtn}
            onPress={() => decrementQuantity(item.product.id)}>
            <Text style={styles.quantityBtnText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantityText}>{item.quantity}</Text>
          <TouchableOpacity
            style={styles.quantityBtn}
            onPress={() => addToCart(item.product)}>
            <Text style={styles.quantityBtnText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.removeBtn}
            onPress={() => removeFromCart(item.product.id)}>
            <Text style={styles.removeBtnText}>Supprimer</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.subtotal}>
          Prix: {(item.product.prix * item.quantity).toFixed(2)} TND
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={item => item.product.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalPrice}>{totalPrice.toFixed(2)} TND</Text>
        </View>
        <TouchableOpacity
          style={styles.commanderBtn}
          activeOpacity={0.8}
          onPress={handleCommander}>
          <Text style={styles.commanderBtnText}>Commander</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F5F7FA'},
  list: {padding: 16, paddingBottom: 8},
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    flexDirection: 'row',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  image: {width: 100, height: 100},
  cardContent: {flex: 1, padding: 12, justifyContent: 'center'},
  cardTitle: {fontSize: 15, fontWeight: 'bold', color: '#1C2B38', marginBottom: 4},
  cardPrice: {fontSize: 14, color: '#546E7A', marginBottom: 6},
  quantityRow: {flexDirection: 'row', alignItems: 'center', marginBottom: 4},
  quantityBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#E8EDF2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityBtnText: {fontSize: 16, fontWeight: 'bold', color: '#1C2B38'},
  quantityText: {
    fontSize: 15,
    fontWeight: 'bold',
    marginHorizontal: 12,
    color: '#1C2B38',
  },
  removeBtn: {marginLeft: 'auto'},
  removeBtnText: {fontSize: 12, color: '#B71C1C', fontWeight: '600'},
  subtotal: {fontSize: 13, fontWeight: 'bold', color: '#1565C0'},
  footer: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#E8EDF2',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  totalLabel: {fontSize: 18, fontWeight: 'bold', color: '#1C2B38'},
  totalPrice: {fontSize: 20, fontWeight: 'bold', color: '#1C2B38'},
  commanderBtn: {
    backgroundColor: '#2E7D32',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
  },
  commanderBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F5F7FA',
  },
  emptyIcon: {fontSize: 64, marginBottom: 16},
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1C2B38',
    marginBottom: 8,
  },
  emptyDesc: {fontSize: 14, color: '#546E7A', textAlign: 'center'},
});

import React from 'react';
import {TouchableOpacity, Text, View, StyleSheet} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {HomeScreen} from '../screens/HomeScreen';
import {CategoryListScreen} from '../screens/CategoryListScreen';
import {SubcategoryListScreen} from '../screens/SubcategoryListScreen';
import {ProductListScreen} from '../screens/ProductListScreen';
import {CartScreen} from '../screens/CartScreen';
import {RootStackParamList} from '../types';
import {useCart} from '../context/CartContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

function CartButton({navigation}: {navigation: any}) {
  const {totalCount} = useCart();

  return (
    <TouchableOpacity
      style={styles.cartBtn}
      onPress={() => navigation.navigate('Cart')}>
      <Text style={styles.cartIcon}>🛒</Text>
      {totalCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{totalCount}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {backgroundColor: '#0D1B2A'},
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {fontWeight: 'bold'},
        }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="CategoryList"
          component={CategoryListScreen}
          options={({navigation}) => ({
            title: 'Categories',
            headerRight: () => <CartButton navigation={navigation} />,
          })}
        />
        <Stack.Screen
          name="SubcategoryList"
          component={SubcategoryListScreen}
          options={({route, navigation}) => ({
            title: route.params.category.nom,
            headerRight: () => <CartButton navigation={navigation} />,
          })}
        />
        <Stack.Screen
          name="ProductList"
          component={ProductListScreen}
          options={({route, navigation}) => ({
            title: route.params.subcategory.nom,
            headerRight: () => <CartButton navigation={navigation} />,
          })}
        />
        <Stack.Screen
          name="Cart"
          component={CartScreen}
          options={{title: 'Mon Panier'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  cartBtn: {
    marginRight: 8,
    padding: 4,
  },
  cartIcon: {
    fontSize: 24,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#E53935',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
});

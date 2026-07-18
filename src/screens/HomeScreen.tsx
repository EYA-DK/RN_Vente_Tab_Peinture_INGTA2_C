import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, ImageBackground, SafeAreaView} from 'react-native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export function HomeScreen({navigation}: Props) {
  return (
    <ImageBackground
      source={require('../assets/home.png')}
      style={styles.background}
      imageStyle={styles.bgImage}>
      <View style={styles.overlay} />
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Tableaux{'\n'}de Peinture</Text>
        <Text style={styles.subtitle}>Explorez notre catalogue d'art</Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('CategoryList')}>
            <Text style={styles.buttonText}>Categories</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  bgImage: {
    opacity: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(13, 27, 42, 0.4)',
  },
  container: {
    flex: 1,
    paddingTop: 80,
    alignItems: 'center',
  },
  title: {
    fontSize: 48,
    fontFamily: 'Vivaldi',
    color: '#1C2B38',
    textAlign: 'center',
    lineHeight: 60,
    letterSpacing: 2,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: '#546E7A',
    marginBottom: 48,
    textAlign: 'center',
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    marginBottom: 180,
  },
  button: {
    backgroundColor: '#D4A574',
    paddingHorizontal: 56,
    paddingVertical: 16,
    borderRadius: 30,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
  },
});

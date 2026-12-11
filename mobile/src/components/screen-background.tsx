import React from 'react';
import { ImageBackground, StyleSheet, ViewProps } from 'react-native';

export default function ScreenBackground({ children, style }: ViewProps) {
  return (
    <ImageBackground
      source={require('../../assets/images/crimson-silk-wave.png')}
      resizeMode="stretch"
      style={[styles.fill, style]}
    >
      {children}
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  fill: { flex: 1, width: '100%', minHeight: '100%' },
});

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { enableScreens } from 'react-native-screens';
import TabNavigator from './src/Navigation/TabNavigator';
import { CartProvider } from './src/Context/index';

enableScreens(true);

const App = () => (
  <CartProvider>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
  </CartProvider>
);

export default App;

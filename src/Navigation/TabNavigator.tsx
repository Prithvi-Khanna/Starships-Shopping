import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../Screens/Home';
import Search from '../Screens/Search';
import Cart from '../Screens/Cart';

const Tab = createBottomTabNavigator();

const TabNavigator = () => (
  <Tab.Navigator screenOptions={{ headerShown: false }}>
    <Tab.Screen
      name="Home"
      component={Home}
    />
    <Tab.Screen
      name="Search"
      component={Search}
    />
    <Tab.Screen
      name="Cart"
      component={Cart}
    />
  </Tab.Navigator>
);

export default TabNavigator;

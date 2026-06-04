import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import HomeScreen from '../screens/HomeScreen';
import PoojaRoomScreen from '../screens/PoojaRoomScreen';
import FestivalScreen from '../screens/FestivalScreen';
import StoreScreen from '../screens/StoreScreen';
import PilgrimageScreen from '../screens/PilgrimageScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#FF6B35',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="PoojaRoom"
        component={PoojaRoomScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="altar" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Festival"
        component={FestivalScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="calendar-star" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Store"
        component={StoreScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="store" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Pilgrimage"
        component={PilgrimageScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="map-marker-radius" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Icon name="account-circle" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
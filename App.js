import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screen/HomeScreen';
import AdminLoginScreen from './screen/AdminLoginScreen';
import UserDashboard from './screen/UserDashboard';
import CertificateRequestScreen from './screen/CertificateRequestScreen';
import AdminCertificateRequests from './screen/AdminDashboard';

import { CertificateProvider } from './screen/CertificateContext';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <CertificateProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="AdminLogin" component={AdminLoginScreen} />
          <Stack.Screen name="UserDashboard" component={UserDashboard} />
          <Stack.Screen name="CertificateRequest" component={CertificateRequestScreen} />
          <Stack.Screen name="AdminCertificateRequests" component={AdminCertificateRequests} />
        </Stack.Navigator>
      </NavigationContainer>
    </CertificateProvider>
  );
}

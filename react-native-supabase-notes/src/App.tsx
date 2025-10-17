import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AuthScreen from './screens/AuthScreen';
import NotesScreen from './screens/NotesScreen';
import { supabase } from './services/supabase';
import { useAuth } from './hooks/useAuth';

const Stack = createStackNavigator();

const App = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return null; // You can return a loading spinner here
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          <Stack.Screen name="Notes" component={NotesScreen} />
        ) : (
          <Stack.Screen name="Auth" component={AuthScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
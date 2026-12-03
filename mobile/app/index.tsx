import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useApp } from '../src/state/AppState';
import { C } from '../src/theme';

export default function Index() {
  const { ready, settings } = useApp();
  if (!ready) return <View style={{ flex: 1, backgroundColor: C.cream, justifyContent: 'center' }}><ActivityIndicator color={C.ink} /></View>;
  return <Redirect href={settings.onboarded ? '/home' : '/onboarding'} />;
}

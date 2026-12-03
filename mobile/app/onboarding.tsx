import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BigButton, Mascot, Screen } from '../src/components/ui';
import { useApp } from '../src/state/AppState';
import { AGE_GROUPS } from '../src/data/types';
import { C } from '../src/theme';

export default function Onboarding() {
  const { settings, setSettings, t } = useApp();
  const router = useRouter();
  const [step, setStep] = useState(0);
  return (
    <Screen back={false} bg={C.soft}>
      <ScrollView contentContainerStyle={{ padding: 20, alignItems: 'center', gap: 16 }}>
        <View style={{ flexDirection: 'row', gap: 4 }}>
          <Mascot kind="elephant" size={70} /><Mascot kind="lion" size={70} /><Mascot kind="panda" size={70} />
        </View>
        <Text style={{ fontSize: 32, fontWeight: '900', color: C.ink, textAlign: 'center' }}>{t('appName')}</Text>
        <Text style={{ fontSize: 20, color: C.inkSoft, fontWeight: '700' }}>{t('tagline')}</Text>
        <Text style={{ fontSize: 14, color: C.inkSoft }}>{t('parentSetup')}</Text>
        {step === 0 ? (
          <View style={{ width: '100%', gap: 12 }}>
            <Text style={{ fontSize: 22, fontWeight: '800', color: C.ink, textAlign: 'center' }}>{t('chooseLang')}</Text>
            <BigButton label="English" color={settings.lang === 'en' ? C.sun : C.white} onPress={() => setSettings({ lang: 'en' })} />
            <BigButton label="हिन्दी" color={settings.lang === 'hi' ? C.sun : C.white} onPress={() => setSettings({ lang: 'hi' })} />
            <BigButton label={t('next')} color={C.mint} onPress={() => setStep(1)} />
          </View>
        ) : (
          <View style={{ width: '100%', gap: 12 }}>
            <Text style={{ fontSize: 22, fontWeight: '800', color: C.ink, textAlign: 'center' }}>{t('chooseAge')}</Text>
            {AGE_GROUPS.map((a) => (
              <BigButton key={a} label={`${a} ${t('years')}`} color={settings.age === a ? C.sun : C.white} onPress={() => setSettings({ age: a })} />
            ))}
            <BigButton label={t('start')} color={C.mint} onPress={() => { setSettings({ onboarded: true }); router.replace('/home'); }} />
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

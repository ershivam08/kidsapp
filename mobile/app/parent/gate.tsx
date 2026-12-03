import React, { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { BigButton, Screen } from '../../src/components/ui';
import { useApp } from '../../src/state/AppState';
import { checkGate, makeGate } from '../../src/lib/gate';
import { C } from '../../src/theme';

export default function Gate() {
  const { t } = useApp();
  const router = useRouter();
  const [g, setG] = useState(() => makeGate());
  const [v, setV] = useState('');
  const [err, setErr] = useState(false);
  return (
    <Screen title={t('gateTitle')}>
      <View style={{ padding: 24, alignItems: 'center', gap: 16 }}>
        <Text style={{ fontSize: 20, color: C.inkSoft }}>{t('gateAsk')}</Text>
        <Text style={{ fontSize: 44, fontWeight: '900', color: C.ink }}>{g.a} × {g.b} = ?</Text>
        <TextInput value={v} onChangeText={(x) => { setV(x.replace(/\D/g, '')); setErr(false); }} keyboardType="number-pad" maxLength={3}
          accessibilityLabel="answer" style={{ width: 160, height: 64, borderRadius: 20, backgroundColor: C.white, fontSize: 32, textAlign: 'center', fontWeight: '800', color: C.ink }} />
        {err ? <Text style={{ fontSize: 16, color: '#B3261E', fontWeight: '700' }}>{t('gateWrong')}</Text> : null}
        <BigButton label={t('next')} color={C.mint} onPress={() => {
          if (checkGate(g, v)) router.replace('/parent');
          else { setErr(true); setV(''); setG(makeGate()); }
        }} />
      </View>
    </Screen>
  );
}

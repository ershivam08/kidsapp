import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Screen } from '../src/components/ui';
import { useApp } from '../src/state/AppState';
import { C } from '../src/theme';

export default function ProgressScreen() {
  const { progress, t } = useApp();
  const kinds = ['learn', 'game', 'rhyme', 'story', 'math', 'create'];
  const count = (k: string) => Object.entries(progress.completed).filter(([key]) => key.startsWith(k + ':')).reduce((a, [, v]) => a + v, 0);
  return (
    <Screen title={t('progress')}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 14, alignItems: 'center' }}>
        <Text style={{ fontSize: 64 }}>⭐ {progress.stars}</Text>
        {[['📚', 'learn', t('learn')], ['🎮', 'game', t('games')], ['🎵', 'rhyme', t('rhymes')], ['📖', 'story', t('stories')], ['➕', 'math', t('m_math')], ['🖍️', 'create', t('create')]].map(([a, k, l]) => (
          <View key={k} style={{ flexDirection: 'row', backgroundColor: C.white, borderRadius: 24, padding: 16, width: '100%', alignItems: 'center', gap: 12 }}>
            <Text style={{ fontSize: 32 }}>{a}</Text>
            <Text style={{ flex: 1, fontSize: 20, fontWeight: '800', color: C.ink }}>{l}</Text>
            <Text style={{ fontSize: 24, fontWeight: '900', color: C.ink }}>{count(kinds.includes(k) ? k : k)}</Text>
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

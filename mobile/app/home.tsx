import React, { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Mascot, Screen, Tile, useGrid } from '../src/components/ui';
import { useApp } from '../src/state/AppState';
import { AGE_GROUPS } from '../src/data/types';
import { modulesForAge } from '../src/data/modules';
import { C } from '../src/theme';

export default function Home() {
  const { settings, progress, t } = useApp();
  const router = useRouter();
  const g = useGrid(150);
  const ageIdx = AGE_GROUPS.indexOf(settings.age);
  const mods = useMemo(() => modulesForAge(ageIdx), [ageIdx]);
  // Deterministic "today" activity: rotates through available modules by date.
  const today = mods[Math.floor(Date.now() / 86400000) % mods.length];
  const sections = [
    { k: 'games', art: '🎮', color: C.sky, to: '/games' },
    { k: 'rhymes', art: '🎵', color: C.rose, to: '/fun?tab=rhymes' },
    { k: 'stories', art: '📖', color: C.mint, to: '/fun?tab=stories' },
    { k: 'create', art: '🖍️', color: C.peach, to: '/create' },
    { k: 'progress', art: '⭐', color: C.sun, to: '/progress' },
    { k: 'parents', art: '🔒', color: C.lavender, to: '/parent/gate' },
  ];
  return (
    <Screen back={false} bg={C.cream}>
      <ScrollView contentContainerStyle={{ padding: g.pad, paddingBottom: 40, gap: 16 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: C.white, borderRadius: 28, padding: 12, gap: 8 }}>
          <Mascot kind="elephant" size={64} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 24, fontWeight: '900', color: C.ink }}>{t('welcome')}</Text>
            <Text style={{ fontSize: 15, color: C.inkSoft, fontWeight: '700' }}>{settings.age} {t('years')} · ⭐ {progress.stars}</Text>
          </View>
        </View>
        <Text style={{ fontSize: 20, fontWeight: '800', color: C.ink }}>{t('daily')}</Text>
        <Tile art={today.art} label={t('m_' + today.id)} color={today.color} size={g.size * 1.4} onPress={() => router.push(`/learn/${today.id}`)} />
        <Text style={{ fontSize: 20, fontWeight: '800', color: C.ink }}>{t('learn')}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: g.gap }}>
          {mods.map((m) => <Tile key={m.id} art={m.art} label={t('m_' + m.id)} color={m.color} size={g.size} onPress={() => router.push(`/learn/${m.id}`)} />)}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: g.gap }}>
          {sections.map((x) => <Tile key={x.k} art={x.art} label={t(x.k)} color={x.color} size={g.size} onPress={() => router.push(x.to as never)} />)}
        </View>
      </ScrollView>
    </Screen>
  );
}

import React from 'react';
import { ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Tile, useGrid } from '../../src/components/ui';
import { useApp } from '../../src/state/AppState';
import { GAME_LIST } from '../../src/games/engine';
import { AGE_GROUPS } from '../../src/data/types';

export default function Games() {
  const { settings, t } = useApp();
  const router = useRouter();
  const g = useGrid(150);
  const ageIdx = AGE_GROUPS.indexOf(settings.age);
  return (
    <Screen title={t('games')}>
      <ScrollView contentContainerStyle={{ padding: g.pad, flexDirection: 'row', flexWrap: 'wrap', gap: g.gap }}>
        {GAME_LIST.filter((x) => x.minAge <= ageIdx).map((x) => (
          <Tile key={x.id} art={x.art} label={t('g_' + x.id)} color={x.color} size={g.size} onPress={() => router.push(`/games/${x.id}`)} />
        ))}
      </ScrollView>
    </Screen>
  );
}

import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { BigButton, Screen } from '../../src/components/ui';
import { useApp } from '../../src/state/AppState';
import { RHYMES } from '../../src/data/rhymes';
import { STORIES } from '../../src/data/stories';
import { speak, stopSpeaking } from '../../src/lib/speak';
import { C } from '../../src/theme';

export default function Fun() {
  const { tab } = useLocalSearchParams<{ tab?: string }>();
  const { settings, t, log, fav, progress } = useApp();
  const [mode, setMode] = useState<'rhymes' | 'stories'>(tab === 'stories' ? 'stories' : 'rhymes');
  const [rhymeId, setRhymeId] = useState<string | null>(null);
  const [story, setStory] = useState<{ id: string; page: number } | null>(null);
  const lang = settings.lang;
  const say = (txt: string) => speak(txt, lang, settings.sound);

  if (rhymeId) {
    const r = RHYMES.find((x) => x.id === rhymeId)!;
    return (
      <Screen title={r.title}>
        <ScrollView contentContainerStyle={{ padding: 20, gap: 14, alignItems: 'center' }}>
          <Text style={{ fontSize: 90 }}>{r.art}</Text>
          {r.lines.map((l) => <Text key={l} style={{ fontSize: 26, fontWeight: '800', color: C.ink, textAlign: 'center' }}>{l}</Text>)}
          <Text style={{ fontSize: 12, color: C.inkSoft }}>{r.source}</Text>
          <BigButton art="🔊" label={t('read')} color={C.sky} onPress={() => { log('rhyme', r.id, 1); speak(r.lines.join(' '), r.lang, settings.sound); }} />
          <BigButton art={progress.favorites.includes(r.id) ? '💛' : '🤍'} label={t('favorite')} color={C.sun} onPress={() => fav(r.id)} />
          <BigButton label={t('back')} color={C.mint} onPress={() => { stopSpeaking(); setRhymeId(null); }} />
        </ScrollView>
      </Screen>
    );
  }
  if (story) {
    const s = STORIES.find((x) => x.id === story.id)!;
    const last = story.page >= s.pages.length;
    const p = s.pages[Math.min(story.page, s.pages.length - 1)];
    return (
      <Screen title={s.title[lang]}>
        <View style={{ flex: 1, padding: 20, alignItems: 'center', gap: 16 }}>
          <Text style={{ fontSize: 110 }}>{last ? '🌟' : p.art}</Text>
          <Text style={{ fontSize: 26, fontWeight: '800', color: C.ink, textAlign: 'center' }}>{last ? `${t('moral')}: ${s.moral[lang]}` : p[lang]}</Text>
          <BigButton art="🔊" label={t('read')} color={C.sky} onPress={() => say(last ? s.moral[lang] : p[lang])} />
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <BigButton label={t('back')} color={C.white} onPress={() => { stopSpeaking(); if (story.page === 0) setStory(null); else setStory({ id: story.id, page: story.page - 1 }); }} />
            <BigButton label={last ? t('close') : t('next')} color={C.mint} onPress={() => { stopSpeaking(); if (last) { log('story', s.id, 1); setStory(null); } else setStory({ id: story.id, page: story.page + 1 }); }} />
          </View>
        </View>
      </Screen>
    );
  }
  return (
    <Screen title={t('fun')}>
      <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 16 }}>
        <BigButton label={t('rhymes')} color={mode === 'rhymes' ? C.sun : C.white} style={{ flex: 1 }} onPress={() => setMode('rhymes')} />
        <BigButton label={t('stories')} color={mode === 'stories' ? C.sun : C.white} style={{ flex: 1 }} onPress={() => setMode('stories')} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        {mode === 'rhymes'
          ? RHYMES.filter((r) => r.lang === lang).concat(RHYMES.filter((r) => r.lang !== lang)).map((r) => (
              <BigButton key={r.id} art={r.art} label={r.title} color={C.rose} style={{ justifyContent: 'flex-start' }} onPress={() => setRhymeId(r.id)} />))
          : STORIES.map((s) => <BigButton key={s.id} art={s.art} label={s.title[lang]} color={C.mint} style={{ justifyContent: 'flex-start' }} onPress={() => setStory({ id: s.id, page: 0 })} />)}
      </ScrollView>
    </Screen>
  );
}

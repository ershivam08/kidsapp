import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { BigButton, Screen, useGrid } from '../../src/components/ui';
import { useApp } from '../../src/state/AppState';
import { MODULES } from '../../src/data/modules';
import { COLORS } from '../../src/data/items';
import { Item } from '../../src/data/types';
import { speak } from '../../src/lib/speak';
import { makeMathQuestion } from '../../src/games/engine';
import { C } from '../../src/theme';

const isLetter = (c: string) => ['alphabet', 'swar', 'vyanjan'].includes(c);

function MathPractice() {
  const { settings, t, log } = useApp();
  const [q, setQ] = useState(() => makeMathQuestion(3));
  const [msg, setMsg] = useState('');
  const ageIdx = ['1-2', '2-3', '3-4', '4-5'].indexOf(settings.age);
  const next = () => { setQ(makeMathQuestion(ageIdx)); setMsg(''); };
  return (
    <View style={{ alignItems: 'center', padding: 20, gap: 16 }}>
      <Text style={{ fontSize: 40, fontWeight: '900', color: C.ink }}>{q.a} {q.add ? '+' : '−'} {q.b} = ?</Text>
      <Text style={{ fontSize: 32 }}>{'🍎'.repeat(q.a)} {q.add ? '+' : '−'} {'🍎'.repeat(q.b)}</Text>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        {q.options.map((o) => (
          <BigButton key={o} label={String(o)} color={C.sky} style={{ minWidth: 88 }} onPress={() => {
            if (o === q.ans) { setMsg(t('great') + ' ⭐'); log('math', `${q.a}${q.add ? '+' : '-'}${q.b}`, 1); setTimeout(next, 900); } else setMsg(t('tryAgain'));
          }} />
        ))}
      </View>
      <Text style={{ fontSize: 24, fontWeight: '800', color: C.ink }}>{msg}</Text>
    </View>
  );
}

export default function LearnModule() {
  const { module: id } = useLocalSearchParams<{ module: string }>();
  const mod = MODULES.find((m) => m.id === id);
  const { settings, t, log, fav, progress } = useApp();
  const g = useGrid(id === 'numbers' ? 72 : 100);
  const [sel, setSel] = useState<Item | null>(null);
  if (!mod) return <Screen title="?"><Text style={{ padding: 20, fontSize: 20 }}>{t('p_none')}</Text></Screen>;
  const lang = settings.lang;
  const open = (i: Item) => {
    setSel(i);
    log('learn', i.id);
    speak(lang === 'hi' ? i.hi : i.en, lang, settings.sound);
  };
  const hex = sel && 'hex' in sel ? (sel as (typeof COLORS)[number]).hex : undefined;
  return (
    <Screen title={t('m_' + mod.id)} bg={C.cream}>
      {mod.id === 'math' ? <MathPractice /> : (
        <ScrollView contentContainerStyle={{ padding: g.pad, flexDirection: 'row', flexWrap: 'wrap', gap: g.gap, paddingBottom: 40 }}>
          {mod.items.map((i) => {
            const c = COLORS.find((x) => x.id === i.id);
            return (
              <Pressable key={i.id} accessibilityRole="button" accessibilityLabel={lang === 'hi' ? i.hi : i.en} onPress={() => open(i)}
                style={{ width: g.size, height: g.size, borderRadius: 24, backgroundColor: c ? c.hex : mod.color, alignItems: 'center', justifyContent: 'center', borderWidth: c ? 3 : 0, borderColor: C.ink }}>
                <Text style={{ fontSize: i.category === 'numbers' ? g.size * 0.4 : g.size * 0.4 }}>{c ? '' : i.category === 'swar' || i.category === 'vyanjan' ? i.hi : i.category === 'alphabet' ? i.en : i.art}</Text>
                {!c && i.category !== 'numbers' && !isLetter(i.category) && <Text style={{ fontSize: 13, fontWeight: '800', color: C.ink }} numberOfLines={1}>{lang === 'hi' ? i.hi : i.en}</Text>}
              </Pressable>
            );
          })}
        </ScrollView>
      )}
      <Modal visible={!!sel} transparent animationType="fade" onRequestClose={() => setSel(null)}>
        {sel && (
          <View style={{ flex: 1, backgroundColor: 'rgba(43,58,85,0.5)', justifyContent: 'center', padding: 20 }}>
            <View style={{ backgroundColor: C.white, borderRadius: 32, padding: 24, alignItems: 'center', gap: 10 }}>
              {hex ? <View style={{ width: 140, height: 140, borderRadius: 70, backgroundColor: hex, borderWidth: 3, borderColor: C.ink }} />
                : <Text style={{ fontSize: sel.category === 'numbers' ? 96 : 110, color: C.ink, fontWeight: '900' }}>{isLetter(sel.category) ? (sel.category === 'alphabet' ? `${sel.en} ${sel.en.toLowerCase()}` : sel.hi) : sel.art}</Text>}
              {sel.example && sel.example.en ? <Text style={{ fontSize: 56 }}>{sel.example.art}</Text> : null}
              <Text style={{ fontSize: 30, fontWeight: '900', color: C.ink, textAlign: 'center' }}>{sel.example ? (lang === 'hi' ? sel.example.hi : sel.example.en) : (lang === 'hi' ? sel.hi : sel.en)}</Text>
              {!isLetter(sel.category) && <Text style={{ fontSize: 20, color: C.inkSoft, fontWeight: '700' }}>{lang === 'hi' ? sel.en : sel.hi}</Text>}
              <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                <BigButton art="🔊" label={t('listen')} color={C.sky} onPress={() => speak(sel.example ? `${sel.en}. ${lang === 'hi' ? sel.example.hi : sel.example.en}` : lang === 'hi' ? sel.hi : sel.en, lang, settings.sound)} />
                {sel.sound && <BigButton art={sel.art} label="🔊" color={C.rose} onPress={() => speak(sel.sound![lang], lang, settings.sound)} />}
                <BigButton art={progress.favorites.includes(sel.id) ? '💛' : '🤍'} label={t('favorite')} color={C.sun} onPress={() => fav(sel.id)} />
              </View>
              <BigButton label={t('close')} color={C.mint} onPress={() => setSel(null)} />
            </View>
          </View>
        )}
      </Modal>
    </Screen>
  );
}

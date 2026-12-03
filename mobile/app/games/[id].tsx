import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { BigButton, Mascot, Screen, useGrid } from '../../src/components/ui';
import { useApp } from '../../src/state/AppState';
import { AGE_GROUPS } from '../../src/data/types';
import { GameId, MemoryCard, Question, isCorrect, makeMemoryDeck, makeQuestion } from '../../src/games/engine';
import { speak } from '../../src/lib/speak';
import { C } from '../../src/theme';

const ROUNDS = 5;

function useShake(calm: boolean) {
  const v = useRef(new Animated.Value(0)).current;
  const run = () => {
    if (calm) return;
    Animated.sequence([-8, 8, -5, 5, 0].map((x) => Animated.timing(v, { toValue: x, duration: 60, useNativeDriver: true }))).start();
  };
  return { v, run };
}

function Finish({ stars, onAgain }: { stars: number; onAgain: () => void }) {
  const { t } = useApp();
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 20 }}>
      <Mascot kind="panda" size={110} />
      <Text style={{ fontSize: 34, fontWeight: '900', color: C.ink }}>{t('great')}</Text>
      <Text style={{ fontSize: 40 }}>{'⭐'.repeat(stars)}</Text>
      <BigButton label={t('playAgain')} color={C.sun} onPress={onAgain} />
    </View>
  );
}

function ChoiceGame({ game }: { game: GameId }) {
  const { settings, t, log } = useApp();
  const ageIdx = AGE_GROUPS.indexOf(settings.age);
  const [round, setRound] = useState(0);
  const [stars, setStars] = useState(0);
  const [q, setQ] = useState<Question>(() => makeQuestion(game, ageIdx));
  const [msg, setMsg] = useState('');
  const [locked, setLocked] = useState(false);
  const shake = useShake(settings.calm);
  const g = useGrid(110);
  const lang = settings.lang;

  const answer = (id: string) => {
    if (locked) return;
    if (isCorrect(q, id)) {
      setLocked(true); setMsg(t('great') + ' ⭐');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
      setStars((s) => s + 1);
      setTimeout(() => {
        if (round + 1 >= ROUNDS) { log('game', game, 1); setRound(ROUNDS); } else { setRound((r) => r + 1); setQ(makeQuestion(game, ageIdx)); }
        setMsg(''); setLocked(false);
      }, 900);
    } else { setMsg(t('tryAgain')); shake.run(); }
  };
  const restart = () => { setRound(0); setStars(0); setQ(makeQuestion(game, ageIdx)); setMsg(''); };

  if (round >= ROUNDS) return <Finish stars={stars} onAgain={restart} />;
  const size = Math.min(g.size * 1.2, 150);
  return (
    <View style={{ flex: 1, padding: 16, alignItems: 'center', gap: 14 }}>
      <Text style={{ fontSize: 18, color: C.inkSoft, fontWeight: '800' }}>{round + 1} / {ROUNDS}  ·  {'⭐'.repeat(stars)}</Text>
      <Pressable accessibilityRole="button" onPress={() => q.speak && speak(q.speak[lang], lang, settings.sound)}
        style={{ backgroundColor: C.white, borderRadius: 28, padding: 18, minWidth: '80%', alignItems: 'center', gap: 6 }}>
        {q.promptArt ? <Text style={{ fontSize: q.promptArt.length > 8 ? 36 : 72 }}>{q.promptArt}</Text> : null}
        {q.promptText ? <Text style={{ fontSize: 28, fontWeight: '900', color: C.ink, textAlign: 'center' }}>{q.promptText}</Text> : null}
        {q.speak ? <Text style={{ fontSize: 16, color: C.inkSoft }}>🔊 {t('tapToHear')}</Text> : null}
      </Pressable>
      <Animated.View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14, justifyContent: 'center', transform: [{ translateX: shake.v }] }}>
        {q.options.map((o) => (
          <Pressable key={o.id} accessibilityRole="button" accessibilityLabel={o.label ?? o.art ?? o.id} onPress={() => answer(o.id)}
            style={{ width: size, height: size, borderRadius: 28, backgroundColor: o.hex ?? C.sky, alignItems: 'center', justifyContent: 'center', borderWidth: o.hex ? 3 : 0, borderColor: C.ink }}>
            {o.art ? <Text style={{ fontSize: size * 0.5 }}>{o.art}</Text> : null}
            {o.label ? <Text style={{ fontSize: size * 0.45, fontWeight: '900', color: C.ink }}>{o.label}</Text> : null}
          </Pressable>
        ))}
      </Animated.View>
      <Text style={{ fontSize: 26, fontWeight: '900', color: C.ink, minHeight: 36 }}>{msg}</Text>
    </View>
  );
}

function MemoryGame() {
  const { settings, t, log } = useApp();
  const ageIdx = AGE_GROUPS.indexOf(settings.age);
  const pairs = ageIdx === 0 ? 3 : ageIdx === 1 ? 4 : 6;
  const [deck, setDeck] = useState<MemoryCard[]>(() => makeMemoryDeck(pairs));
  const [open, setOpen] = useState<string[]>([]);
  const [done, setDone] = useState<string[]>([]);
  const busy = useRef(false);
  const g = useGrid(80);
  const tap = (c: MemoryCard) => {
    if (busy.current || open.includes(c.key) || done.includes(c.pairId)) return;
    const next = [...open, c.key];
    setOpen(next);
    if (next.length === 2) {
      busy.current = true;
      const [a, b] = next.map((k) => deck.find((d) => d.key === k)!);
      setTimeout(() => {
        if (a.pairId === b.pairId) setDone((d) => { const nd = [...d, a.pairId]; if (nd.length === pairs) log('game', 'memory', 1); return nd; });
        setOpen([]); busy.current = false;
      }, 800);
    }
  };
  if (done.length === pairs) return <Finish stars={3} onAgain={() => { setDeck(makeMemoryDeck(pairs)); setDone([]); setOpen([]); }} />;
  return (
    <View style={{ flex: 1, padding: 16, flexDirection: 'row', flexWrap: 'wrap', gap: g.gap, justifyContent: 'center', alignContent: 'center' }}>
      {deck.map((c) => {
        const up = open.includes(c.key) || done.includes(c.pairId);
        return (
          <Pressable key={c.key} accessibilityRole="button" accessibilityLabel={up ? c.art : t('g_memory')} onPress={() => tap(c)}
            style={{ width: g.size, height: g.size, borderRadius: 22, backgroundColor: up ? C.white : C.lavender, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: g.size * 0.5 }}>{up ? c.art : '❓'}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/** Picture matching: tap a picture, then tap its twin in the other column. */
function PairsGame() {
  const { settings, t, log } = useApp();
  const ageIdx = AGE_GROUPS.indexOf(settings.age);
  const n = ageIdx === 0 ? 3 : 4;
  const make = useCallback(() => {
    const d = makeMemoryDeck(n);
    const left = d.filter((c) => c.key.endsWith('a'));
    const right = d.filter((c) => c.key.endsWith('b'));
    return { left, right };
  }, [n]);
  const [{ left, right }, setBoard] = useState(make);
  const [sel, setSel] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [msg, setMsg] = useState('');
  useEffect(() => { if (done.length === n) log('game', 'pairs', 1); }, [done, n, log]);
  if (done.length === n) return <Finish stars={3} onAgain={() => { setBoard(make()); setDone([]); setSel(null); }} />;
  const col = (cards: MemoryCard[], side: 'l' | 'r') => (
    <View style={{ gap: 14 }}>
      {cards.map((c) => {
        const ok = done.includes(c.pairId);
        const picked = sel === c.key;
        return (
          <Pressable key={c.key} accessibilityRole="button" accessibilityLabel={c.art} disabled={ok}
            onPress={() => {
              if (side === 'l') { setSel(c.key); setMsg(''); return; }
              if (!sel) return;
              const l = left.find((x) => x.key === sel)!;
              if (l.pairId === c.pairId) { setDone((d) => [...d, c.pairId]); setMsg(t('great') + ' ⭐'); } else setMsg(t('tryAgain'));
              setSel(null);
            }}
            style={{ width: 100, height: 100, borderRadius: 24, backgroundColor: ok ? C.mint : picked ? C.sun : C.white, alignItems: 'center', justifyContent: 'center', opacity: ok ? 0.6 : 1 }}>
            <Text style={{ fontSize: 52 }}>{c.art}</Text>
          </Pressable>
        );
      })}
    </View>
  );
  return (
    <View style={{ flex: 1, alignItems: 'center', gap: 12, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: '800', color: C.ink }}>{t('q_matchPairs')}</Text>
      <View style={{ flexDirection: 'row', gap: 60 }}>{col(left, 'l')}{col(right, 'r')}</View>
      <Text style={{ fontSize: 24, fontWeight: '900', color: C.ink }}>{msg}</Text>
    </View>
  );
}

export default function Play() {
  const { id } = useLocalSearchParams<{ id: GameId }>();
  const { t } = useApp();
  return (
    <Screen title={t('g_' + id)}>
      {id === 'memory' ? <MemoryGame /> : id === 'pairs' ? <PairsGame /> : <ChoiceGame key={id} game={id} />}
    </Screen>
  );
}

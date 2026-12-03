import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, Text, View, Pressable, useWindowDimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Svg, { Circle, Ellipse, Path, Polygon, Rect } from 'react-native-svg';
import { BigButton, Screen } from '../../src/components/ui';
import { DrawingCanvas, Stroke, Thumb } from '../../src/components/Canvas';
import { useApp } from '../../src/state/AppState';
import { ENGLISH_LETTERS } from '../../src/data/letters';
import { NUMBERS } from '../../src/data/numbers';
import { C } from '../../src/theme';

const PALETTE = ['#E53935', '#1E88E5', '#43A047', '#FDD835', '#FB8C00', '#F06292', '#8E24AA', '#212121', '#6D4C41'];
const SIZES = [6, 12, 22];
const KEY = 'lgk.drawings';
type Mode = 'draw' | 'color' | 'trace';

// Coloring templates: each region is tappable and receives the selected color.
const TEMPLATES: Record<string, { key: string; el: 'rect' | 'poly' | 'circle' | 'ellipse'; p: number[] | string }[]> = {
  house: [
    { key: 'sky', el: 'rect', p: [0, 0, 100, 100] }, { key: 'wall', el: 'rect', p: [20, 45, 60, 40] },
    { key: 'roof', el: 'poly', p: '15,45 50,15 85,45' }, { key: 'door', el: 'rect', p: [43, 60, 14, 25] }, { key: 'sun', el: 'circle', p: [85, 15, 8] },
  ],
  fish: [
    { key: 'water', el: 'rect', p: [0, 0, 100, 100] }, { key: 'body', el: 'ellipse', p: [45, 50, 28, 18] },
    { key: 'tail', el: 'poly', p: '70,50 92,32 92,68' }, { key: 'eye', el: 'circle', p: [34, 45, 4] },
  ],
  flower: [
    { key: 'bg', el: 'rect', p: [0, 0, 100, 100] }, { key: 'stem', el: 'rect', p: [48, 50, 4, 40] },
    { key: 'p1', el: 'circle', p: [50, 28, 12] }, { key: 'p2', el: 'circle', p: [34, 42, 12] }, { key: 'p3', el: 'circle', p: [66, 42, 12] }, { key: 'p4', el: 'circle', p: [50, 54, 12] },
    { key: 'mid', el: 'circle', p: [50, 42, 9] },
  ],
};

function ColoringBook({ size, color, onPaint }: { size: number; color: string; onPaint: () => void }) {
  const [tpl, setTpl] = useState('house');
  const [fills, setFills] = useState<Record<string, string>>({});
  const paint = (k: string) => { setFills((f) => ({ ...f, [`${tpl}.${k}`]: color })); onPaint(); };
  return (
    <View style={{ alignItems: 'center', gap: 10 }}>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {Object.keys(TEMPLATES).map((k) => <BigButton key={k} label={{ house: '🏠', fish: '🐟', flower: '🌸' }[k]!} color={tpl === k ? C.sun : C.white} onPress={() => setTpl(k)} style={{ minWidth: 72 }} />)}
      </View>
      <Svg width={size} height={size} viewBox="0 0 100 100" style={{ backgroundColor: '#fff', borderRadius: 24 }}>
        {TEMPLATES[tpl].map((r) => {
          const common = { key: r.key, fill: fills[`${tpl}.${r.key}`] ?? '#FFFFFF', stroke: C.ink, strokeWidth: 1.2, onPress: () => paint(r.key) };
          const p = r.p as number[];
          if (r.el === 'rect') return <Rect {...common} x={p[0]} y={p[1]} width={p[2]} height={p[3]} />;
          if (r.el === 'circle') return <Circle {...common} cx={p[0]} cy={p[1]} r={p[2]} />;
          if (r.el === 'ellipse') return <Ellipse {...common} cx={p[0]} cy={p[1]} rx={p[2]} ry={p[3]} />;
          return <Polygon {...common} points={r.p as string} />;
        })}
        <Path d="" />
      </Svg>
    </View>
  );
}

export default function Create() {
  const { t, log, settings } = useApp();
  const { width } = useWindowDimensions();
  const size = Math.min(width - 32, 420);
  const [mode, setMode] = useState<Mode>('draw');
  const [color, setColor] = useState(PALETTE[0]);
  const [bw, setBw] = useState(SIZES[1]);
  const [eraser, setEraser] = useState(false);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [guideIdx, setGuideIdx] = useState(0);
  const [guideKind, setGuideKind] = useState<'abc' | '123'>('abc');
  const [saved, setSaved] = useState<{ id: string; strokes: Stroke[] }[]>([]);
  const [msg, setMsg] = useState('');

  useEffect(() => { AsyncStorage.getItem(KEY).then((r) => r && setSaved(JSON.parse(r))).catch(() => undefined); }, []);
  const onStrokes = useCallback((s: Stroke[]) => setStrokes(s), []);
  const guideList = guideKind === 'abc' ? ENGLISH_LETTERS.map((l) => l.en) : NUMBERS.slice(0, 10).map((n) => n.art);
  const guide = mode === 'trace' ? guideList[guideIdx % guideList.length] : undefined;
  const save = async () => {
    if (!strokes.length) return;
    const next = [{ id: String(Date.now()), strokes }, ...saved].slice(0, 12);
    setSaved(next);
    try { await AsyncStorage.setItem(KEY, JSON.stringify(next)); setMsg(t('c_saved')); log('create', mode, 1); } catch { setMsg('!'); }
  };
  const active = eraser ? '#FFFFFF' : color;
  void settings;
  return (
    <Screen title={t('create')}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12, alignItems: 'center' }} scrollEnabled={mode !== 'draw' && mode !== 'trace'}>
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {(['draw', 'color', 'trace'] as Mode[]).map((m) => <BigButton key={m} label={t(`c_${m}`)} color={mode === m ? C.sun : C.white} onPress={() => { setMode(m); setStrokes([]); setMsg(''); }} />)}
        </View>
        <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {PALETTE.map((c) => (
            <Pressable key={c} accessibilityRole="button" accessibilityLabel={c} onPress={() => { setColor(c); setEraser(false); }}
              style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: c, borderWidth: color === c && !eraser ? 4 : 1, borderColor: C.ink }} />
          ))}
        </View>
        {mode === 'color' ? <ColoringBook size={size} color={color} onPaint={() => log('create', 'color')} /> : (
          <>
            <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
              {SIZES.map((s) => (
                <Pressable key={s} accessibilityRole="button" accessibilityLabel={`brush ${s}`} onPress={() => setBw(s)}
                  style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: bw === s ? C.sun : C.white, alignItems: 'center', justifyContent: 'center' }}>
                  <View style={{ width: s, height: s, borderRadius: s, backgroundColor: C.ink }} />
                </Pressable>
              ))}
              <BigButton label={t('c_eraser')} color={eraser ? C.sun : C.white} onPress={() => setEraser((e) => !e)} />
            </View>
            {mode === 'trace' && (
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <BigButton label={guideKind === 'abc' ? '123' : 'ABC'} color={C.white} onPress={() => { setGuideKind(guideKind === 'abc' ? '123' : 'abc'); setGuideIdx(0); setStrokes([]); }} />
                <BigButton label="◀" color={C.white} onPress={() => { setGuideIdx((i) => (i + guideList.length - 1) % guideList.length); setStrokes([]); }} />
                <BigButton label="▶" color={C.white} onPress={() => { setGuideIdx((i) => (i + 1) % guideList.length); setStrokes([]); }} />
              </View>
            )}
            <DrawingCanvas strokes={strokes} onStrokes={onStrokes} color={active} width={eraser ? 28 : bw} size={size} guide={guide} />
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <BigButton label={t('c_clear')} color={C.rose} onPress={() => setStrokes([])} />
              <BigButton label={t('c_save')} color={C.mint} onPress={save} />
            </View>
          </>
        )}
        {msg ? <Text style={{ fontSize: 18, fontWeight: '800', color: C.ink }}>{msg}</Text> : null}
        {saved.length > 0 && (
          <View style={{ width: '100%', gap: 8 }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: C.ink }}>{t('c_mydrawings')}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {saved.map((d) => <Pressable key={d.id} onPress={() => { setMode('draw'); setStrokes(d.strokes); }}><Thumb strokes={d.strokes} size={72} from={size} /></Pressable>)}
            </View>
          </View>
        )}
      </ScrollView>
    </Screen>
  );
}

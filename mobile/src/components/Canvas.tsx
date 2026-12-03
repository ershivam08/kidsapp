import React, { useMemo, useRef, useState } from 'react';
import { PanResponder, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

export interface Stroke { d: string; color: string; width: number }

/** Builds a smooth-ish SVG path from touch points. Exported for tests. */
export function pointsToPath(pts: { x: number; y: number }[]): string {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M${pts[0].x} ${pts[0].y} L${pts[0].x + 0.1} ${pts[0].y + 0.1}`;
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
}

interface Props {
  strokes: Stroke[];
  onStrokes: (s: Stroke[]) => void;
  color: string;
  width: number;
  size: number;
  /** Faint guide drawn under the strokes (tracing letters / templates). */
  guide?: string;
  guideSize?: number;
}

export function DrawingCanvas({ strokes, onStrokes, color, width, size, guide, guideSize = 0.8 }: Props) {
  const [live, setLive] = useState<{ x: number; y: number }[]>([]);
  const pts = useRef<{ x: number; y: number }[]>([]);
  const ref = useRef({ strokes, color, width });
  ref.current = { strokes, color, width };
  const pan = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: (e) => { pts.current = [{ x: e.nativeEvent.locationX, y: e.nativeEvent.locationY }]; setLive(pts.current); },
    onPanResponderMove: (e) => { pts.current = [...pts.current, { x: e.nativeEvent.locationX, y: e.nativeEvent.locationY }]; setLive(pts.current); },
    onPanResponderRelease: () => {
      const { strokes: s, color: c, width: w } = ref.current;
      if (pts.current.length) onStrokes([...s, { d: pointsToPath(pts.current), color: c, width: w }]);
      pts.current = []; setLive([]);
    },
  }), [onStrokes]);
  return (
    <View {...pan.panHandlers} style={{ width: size, height: size, backgroundColor: '#fff', borderRadius: 24, overflow: 'hidden', borderWidth: 3, borderColor: '#DCE6F5' }} accessibilityLabel="drawing area">
      {guide ? <View pointerEvents="none" style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: size * guideSize, color: '#E3E8F2', fontWeight: '900' }}>{guide}</Text></View> : null}
      <Svg width={size} height={size} pointerEvents="none">
        {strokes.map((s, i) => <Path key={i} d={s.d} stroke={s.color} strokeWidth={s.width} strokeLinecap="round" strokeLinejoin="round" fill="none" />)}
        {live.length > 0 && <Path d={pointsToPath(live)} stroke={ref.current.color} strokeWidth={ref.current.width} strokeLinecap="round" strokeLinejoin="round" fill="none" />}
      </Svg>
    </View>
  );
}

export function Thumb({ strokes, size, from }: { strokes: Stroke[]; size: number; from: number }) {
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${from} ${from}`} style={{ backgroundColor: '#fff', borderRadius: 12 }}>
      {strokes.map((s, i) => <Path key={i} d={s.d} stroke={s.color} strokeWidth={s.width} strokeLinecap="round" fill="none" />)}
    </Svg>
  );
}

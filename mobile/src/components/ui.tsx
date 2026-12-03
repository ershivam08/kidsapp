import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { C, MIN_TOUCH, R } from '../theme';
import { useApp } from '../state/AppState';

export function Screen({ children, bg = C.cream, title, back = true }: { children: React.ReactNode; bg?: string; title?: string; back?: boolean }) {
  const router = useRouter();
  const { t } = useApp();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }}>
      {(title || back) && (
        <View style={s.header}>
          {back ? (
            <Pressable accessibilityRole="button" accessibilityLabel={t('back')} onPress={() => (router.canGoBack() ? router.back() : router.replace('/home'))} style={s.backBtn}>
              <Text style={s.backTxt}>◀</Text>
            </Pressable>
          ) : <View style={{ width: MIN_TOUCH }} />}
          <Text style={s.title} numberOfLines={1}>{title}</Text>
          <View style={{ width: MIN_TOUCH }} />
        </View>
      )}
      {children}
    </SafeAreaView>
  );
}

export function BigButton({ label, onPress, color = C.sun, style, art }: { label: string; onPress: () => void; color?: string; style?: ViewStyle; art?: string }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress}
      style={({ pressed }) => [s.big, { backgroundColor: color, opacity: pressed ? 0.85 : 1 }, style]}>
      {art ? <Text style={{ fontSize: 28 }}>{art}</Text> : null}
      <Text style={s.bigTxt}>{label}</Text>
    </Pressable>
  );
}

export function Tile({ art, label, color, onPress, size = 120, fontSize }: { art: string; label?: string; color: string; onPress: () => void; size?: number; fontSize?: number }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label ?? art} onPress={onPress}
      style={({ pressed }) => [s.tile, { width: size, height: size, backgroundColor: color, transform: [{ scale: pressed ? 0.96 : 1 }] }]}>
      <Text style={{ fontSize: fontSize ?? size * 0.42 }}>{art}</Text>
      {label ? <Text style={s.tileTxt} numberOfLines={2} adjustsFontSizeToFit>{label}</Text> : null}
    </Pressable>
  );
}

export function useGrid(minCell = 104, gap = 12, pad = 16) {
  const { width } = useWindowDimensions();
  const cols = Math.max(2, Math.floor((width - pad * 2 + gap) / (minCell + gap)));
  const size = Math.floor((width - pad * 2 - gap * (cols - 1)) / cols);
  return { cols, size, gap, pad };
}

/** Cute original mascots drawn with plain shapes. */
export function Mascot({ kind, size = 96 }: { kind: 'elephant' | 'lion' | 'panda'; size?: number }) {
  const face = { elephant: '#B9C7E6', lion: '#FFC857', panda: '#FFFFFF' }[kind];
  const ear = { elephant: '#9FB1D9', lion: '#F2A93B', panda: '#2B3A55' }[kind];
  const d = size;
  const eye = (left: number) => <View style={{ position: 'absolute', top: d * 0.4, left, width: d * 0.1, height: d * 0.13, borderRadius: d, backgroundColor: C.ink }} />;
  return (
    <View accessibilityLabel={kind} style={{ width: d * 1.3, height: d * 1.1, alignItems: 'center' }}>
      {kind === 'lion' && <View style={{ position: 'absolute', top: 0, width: d * 1.25, height: d * 1.1, borderRadius: d, backgroundColor: '#E8903A' }} />}
      <View style={{ position: 'absolute', top: d * 0.1, left: kind === 'elephant' ? 0 : d * 0.08, width: d * 0.4, height: d * 0.4, borderRadius: d, backgroundColor: ear }} />
      <View style={{ position: 'absolute', top: d * 0.1, right: kind === 'elephant' ? 0 : d * 0.08, width: d * 0.4, height: d * 0.4, borderRadius: d, backgroundColor: ear }} />
      <View style={{ marginTop: d * 0.12, width: d, height: d * 0.92, borderRadius: d, backgroundColor: face, borderWidth: kind === 'panda' ? 2 : 0, borderColor: '#E3E8F0' }}>
        {kind === 'panda' && (<>
          <View style={{ position: 'absolute', top: d * 0.33, left: d * 0.16, width: d * 0.22, height: d * 0.26, borderRadius: d, backgroundColor: C.ink, transform: [{ rotate: '20deg' }] }} />
          <View style={{ position: 'absolute', top: d * 0.33, right: d * 0.16, width: d * 0.22, height: d * 0.26, borderRadius: d, backgroundColor: C.ink, transform: [{ rotate: '-20deg' }] }} />
        </>)}
        {kind === 'panda' ? (<>
          <View style={{ position: 'absolute', top: d * 0.4, left: d * 0.24, width: d * 0.08, height: d * 0.1, borderRadius: d, backgroundColor: '#fff' }} />
          <View style={{ position: 'absolute', top: d * 0.4, right: d * 0.24, width: d * 0.08, height: d * 0.1, borderRadius: d, backgroundColor: '#fff' }} />
        </>) : (<>{eye(d * 0.26)}{eye(d * 0.64)}</>)}
        <View style={{ position: 'absolute', top: d * 0.58, left: d * 0.3, width: d * 0.4, height: kind === 'elephant' ? d * 0.45 : d * 0.26, borderRadius: d, backgroundColor: kind === 'elephant' ? '#A6B7DE' : '#FFE9B8' }} />
        <View style={{ position: 'absolute', top: d * 0.6, left: d * 0.44, width: d * 0.12, height: d * 0.08, borderRadius: d, backgroundColor: C.ink }} />
        <View style={{ position: 'absolute', top: d * 0.5, left: d * 0.06, width: d * 0.16, height: d * 0.1, borderRadius: d, backgroundColor: '#FFB8D0', opacity: 0.8 }} />
        <View style={{ position: 'absolute', top: d * 0.5, right: d * 0.06, width: d * 0.16, height: d * 0.1, borderRadius: d, backgroundColor: '#FFB8D0', opacity: 0.8 }} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8 },
  backBtn: { width: MIN_TOUCH, height: MIN_TOUCH, borderRadius: MIN_TOUCH / 2, backgroundColor: C.white, alignItems: 'center', justifyContent: 'center' },
  backTxt: { fontSize: 22, color: C.ink },
  title: { flex: 1, textAlign: 'center', fontSize: 24, fontWeight: '800', color: C.ink },
  big: { minHeight: MIN_TOUCH + 8, borderRadius: R.btn, paddingHorizontal: 24, paddingVertical: 12, flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center' },
  bigTxt: { fontSize: 22, fontWeight: '800', color: C.ink },
  tile: { borderRadius: R.card, alignItems: 'center', justifyContent: 'center', padding: 8 },
  tileTxt: { marginTop: 4, fontSize: 16, fontWeight: '800', color: C.ink, textAlign: 'center' },
});

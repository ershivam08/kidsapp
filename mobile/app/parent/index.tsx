import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import * as Notifications from 'expo-notifications';
import { BigButton, Screen } from '../../src/components/ui';
import { useApp } from '../../src/state/AppState';
import { AGE_GROUPS } from '../../src/data/types';
import { MODULES } from '../../src/data/modules';
import { ALL_ITEMS } from '../../src/data/items';
import { C } from '../../src/theme';

const REMINDER_ID = 'lgk-daily';

async function setReminder(on: boolean): Promise<boolean> {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    if (!on) return true;
    const perm = await Notifications.requestPermissionsAsync();
    if (!perm.granted) return false;
    await Notifications.scheduleNotificationAsync({
      identifier: REMINDER_ID,
      content: { title: 'Little Genius Kids', body: 'Time for a little play and learning! / थोड़ी देर खेलें और सीखें!' },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: 17, minute: 0 },
    });
    return true;
  } catch { return false; }
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View style={{ backgroundColor: C.white, borderRadius: 24, padding: 16, gap: 10, width: '100%' }}>
    <Text style={{ fontSize: 20, fontWeight: '900', color: C.ink }}>{title}</Text>{children}
  </View>
);

export default function Parent() {
  const { settings, setSettings, progress, resetProgress, t } = useApp();
  const [confirm, setConfirm] = useState(false);
  const [note, setNote] = useState('');
  const name = (id: string) => { const i = ALL_ITEMS.find((x) => x.id === id); return i ? `${i.art} ${i[settings.lang]}` : id; };
  const completed = Object.entries(progress.completed).sort((a, b) => b[1] - a[1]).slice(0, 8);
  return (
    <Screen title={t('parents')}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: 40 }}>
        <Section title={t('p_age')}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {AGE_GROUPS.map((a) => <BigButton key={a} label={`${a}`} color={settings.age === a ? C.sun : C.soft} onPress={() => setSettings({ age: a })} style={{ minWidth: 76 }} />)}
          </View>
        </Section>
        <Section title={t('p_lang')}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <BigButton label="English" color={settings.lang === 'en' ? C.sun : C.soft} onPress={() => setSettings({ lang: 'en' })} />
            <BigButton label="हिन्दी" color={settings.lang === 'hi' ? C.sun : C.soft} onPress={() => setSettings({ lang: 'hi' })} />
          </View>
        </Section>
        <Section title={t('p_sound')}>
          <BigButton label={`${t('p_sound')}: ${settings.sound ? t('on') : t('off')}`} color={settings.sound ? C.mint : C.soft} onPress={() => setSettings({ sound: !settings.sound })} />
          <BigButton label={`${t('reducedMotion')}: ${settings.calm ? t('on') : t('off')}`} color={settings.calm ? C.mint : C.soft} onPress={() => setSettings({ calm: !settings.calm })} />
        </Section>
        <Section title={t('p_reminder')}>
          <Text style={{ color: C.inkSoft, fontSize: 15 }}>{t('p_reminderHelp')}</Text>
          <BigButton label={settings.reminder ? t('on') : t('off')} color={settings.reminder ? C.mint : C.soft} onPress={async () => {
            const next = !settings.reminder; const ok = await setReminder(next); setSettings({ reminder: ok ? next : false });
          }} />
        </Section>
        <Section title={t('p_completed')}>
          {completed.length === 0 ? <Text style={{ color: C.inkSoft }}>{t('p_none')}</Text> : completed.map(([k, n]) => {
            const [kind, id] = k.split(':');
            return <Text key={k} style={{ fontSize: 16, color: C.ink }}>{kind} · {name(id)} × {n}</Text>;
          })}
        </Section>
        <Section title={t('p_history')}>
          {progress.history.length === 0 ? <Text style={{ color: C.inkSoft }}>{t('p_none')}</Text> : progress.history.slice(0, 8).map((h, i) => (
            <Text key={i} style={{ fontSize: 15, color: C.ink }}>{new Date(h.ts).toLocaleDateString()} · {h.kind} · {name(h.id)}</Text>))}
        </Section>
        <Section title={t('p_favorites')}>
          {progress.favorites.length === 0 ? <Text style={{ color: C.inkSoft }}>{t('p_none')}</Text> : <Text style={{ fontSize: 18 }}>{progress.favorites.map(name).join('   ')}</Text>}
        </Section>
        <Section title={t('p_content')}>
          <Text style={{ color: C.inkSoft, fontSize: 15 }}>{t('p_contentHelp')}</Text>
          <Text style={{ fontSize: 15, color: C.ink }}>✅ {MODULES.length} {t('learn')} · {t('p_builtin')}</Text>
          <Text style={{ fontSize: 15, color: C.ink }}>✅ {t('games')}, {t('rhymes')}, {t('stories')}, {t('create')} · {t('p_builtin')}</Text>
        </Section>
        <Section title={t('p_privacy')}><Text style={{ fontSize: 15, color: C.ink }}>{t('p_privacyText')}</Text></Section>
        <Section title={t('p_about')}><Text style={{ fontSize: 15, color: C.ink }}>{t('p_aboutText')}</Text></Section>
        <BigButton label={confirm ? t('p_resetConfirm') : t('p_reset')} color={C.rose} onPress={() => {
          if (!confirm) { setConfirm(true); return; }
          resetProgress(); setConfirm(false); setNote(t('p_resetDone'));
        }} />
        {note ? <Text style={{ fontSize: 16, fontWeight: '800', color: C.ink }}>{note}</Text> : null}
      </ScrollView>
    </Screen>
  );
}

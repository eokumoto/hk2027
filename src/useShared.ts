import { useCallback, useEffect, useRef, useState } from 'react';
import type { SetStateAction } from 'react';
import { supabase, tripId } from './backend';

export function useShared<T extends boolean | string>(kind: 'activity' | 'booking' | 'restaurant') {
  const [value, setValue] = useState<Record<string, T>>({});
  const current = useRef(value);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const queue = useRef(Promise.resolve());
  const sequence = useRef(0);
  const apply = useCallback((next: Record<string, T>) => { current.current = next; setValue(next); }, []);
  useEffect(() => {
    const client = supabase!;
    let alive = true;
    async function refresh() {
      const request = ++sequence.current;
      const { data, error } = await client.from('trip_choices').select('item_id,value').eq('trip_id', tripId).eq('kind', kind);
      if (!alive || request !== sequence.current) return;
      if (error) { setFailed(true); return; }
      const next: Record<string, T> = {};
      for (const row of data ?? []) {
        if (kind === 'activity' && ['rest', 'planned'].includes(row.value)) next[row.item_id] = (row.value === 'rest') as T;
        else if (kind === 'booking' && typeof row.value === 'boolean') next[row.item_id] = row.value as T;
        else if (kind === 'restaurant' && typeof row.value === 'string') next[row.item_id] = row.value as T;
      }
      apply(next); setReady(true); setFailed(false);
    }
    void refresh();
    const channel = client.channel('choices-' + kind).on('postgres_changes',
      { event: '*', schema: 'public', table: 'trip_choices', filter: 'trip_id=eq.' + tripId },
      () => { void refresh(); }).subscribe(status => { if (status === 'SUBSCRIBED') void refresh(); });
    const timer = window.setInterval(refresh, 15000);
    window.addEventListener('online', refresh);
    return () => { alive = false; clearInterval(timer); window.removeEventListener('online', refresh); void client.removeChannel(channel); };
  }, [kind, apply]);

  const update = useCallback((action: SetStateAction<Record<string, T>>) => {
    if (!ready) { setFailed(true); return; }
    queue.current = queue.current.then(async () => {
      const previous = current.current;
      const next = typeof action === 'function' ? action(previous) : action;
      const rows = Object.entries(next).filter(([id, v]) => previous[id] !== v).map(([id, v]) => ({
        trip_id: tripId, kind, item_id: id, value: kind === 'activity' ? (v ? 'rest' : 'planned') : v,
      }));
      if (!rows.length) return;
      ++sequence.current;
      const { error } = await supabase!.from('trip_choices').upsert(rows, { onConflict: 'trip_id,kind,item_id' });
      ++sequence.current;
      if (error) { setFailed(true); return; }
      const merged = { ...current.current };
      for (const row of rows) merged[row.item_id] = next[row.item_id];
      apply(merged); setFailed(false);
    }).catch(() => setFailed(true));
  }, [ready, kind, apply]);
  return [value, update, failed] as const;
}

import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Profile {
  id: string;
  full_name: string;
  email: string;
}

export const useProfiles = () => {
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState<number | null>(null);
  const [recentProfiles, setRecentProfiles] = useState<Profile[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      setLoading(true);
      setError(null);

      const { data, count, error } = await supabase
        .from('profiles')
        .select('id, full_name, email', { count: 'exact' })
        .eq('email_verified', true)
        .order('created_at', { ascending: false });

      if (!isMounted) return;

      if (error) {
        setError(error.message);
      } else {
        const rows = (data ?? []) as Profile[];
        setRecentProfiles(rows);
        setCount(typeof count === 'number' ? count : rows.length);
      }
      setLoading(false);
    };

    load();
    return () => {
      isMounted = false;
    };
  }, []);

  return { loading, count, recentProfiles, error };
};

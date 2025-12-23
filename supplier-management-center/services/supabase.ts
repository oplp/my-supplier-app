import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const BUCKET_NAME = 'supplier-files';

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Supabase 环境变量未配置，请检查 Netlify 设置！');
}

export const supabase = createClient(SUPABASE_URL || '', SUPABASE_KEY || '');

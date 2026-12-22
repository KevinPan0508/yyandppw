import { createClient } from '@supabase/supabase-js';

// 用 Service Role Key 才能在本機直接簽私有 Bucket（絕對不要放進前端或上傳 GitHub！）
const supabaseUrl = 'https://ectavmfbtqbjfchpfyfu.supabase.co';
const serviceRoleKey = 'sb_secret_nPyi_jieUkI8HvcXqLwNog_hB7PbZ5s';
const BUCKET = 'christmas'; // 換成你的 Bucket 名稱
const PREFIX = 'photos';
const EXPIRES_IN = 60 * 60 * 24 * 90; // 90 天 = 7,776,000 秒

const supabase = createClient(supabaseUrl, serviceRoleKey);


const { data: files, error } = await supabase.storage
  .from(BUCKET)
  .list(PREFIX, { limit: 100 });

if (error) throw error;
console.log('list 結果:', files);

const paths = (files ?? [])
  .filter(f => f.name && !f.name.endsWith('/') && f.id) // 排除資料夾/占位項目
  .map(f => (PREFIX ? `${PREFIX}/${f.name}` : f.name))
  .sort();

if (paths.length === 0) {
  console.log('沒有找到可簽發的檔案，請檢查 BUCKET 名稱或 PREFIX 路徑。');
  process.exit(0);
}

const { data: signed, error: signErr } = await supabase.storage
  .from(BUCKET)
  .createSignedUrls(paths, EXPIRES_IN);

if (signErr) throw signErr;

for (const item of signed) {
  const key = item.path.replace(/^photos\//, '').replace(/\.[^.]+$/, '');
  console.log(`  '${key}': '${item.signedUrl}',`);
}
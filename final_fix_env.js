const { spawn } = require('child_process');

function addEnv(name, value, env) {
  return new Promise((resolve, reject) => {
    console.log(`Setting ${name} for ${env}...`);
    const child = spawn('vercel', ['env', 'add', name, env, '--force', '--yes'], {
      stdio: ['pipe', 'inherit', 'inherit'],
      shell: true
    });

    child.stdin.write(value);
    child.stdin.end();

    child.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`Exit code ${code}`));
    });
  });
}

const envs = ['production', 'preview', 'development'];
const data = [
  { name: 'NEXT_PUBLIC_SUPABASE_URL', value: 'https://kysknrflvevmnzhaziey.supabase.co' },
  { name: 'NEXT_PUBLIC_SUPABASE_ANON_KEY', value: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt5c2tucmZsdmV2bW56aGF6aWV5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc3MDkxNjksImV4cCI6MjA5MzI4NTE2OX0.FD-aZYrdDKP2sujhmTT1C9RQnBH4D5Is96itGitPcH8' },
  { name: 'SUPABASE_SERVICE_ROLE_KEY', value: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt5c2tucmZsdmV2bW56aGF6aWV5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzcwOTE2OSwiZXhwIjoyMDkzMjg1MTY5fQ.WQBD2VJF7axkFBn2lXT3fyuQpbF3IdT5HevnSYyhDek' }
];

async function main() {
  for (const item of data) {
    for (const env of envs) {
      await addEnv(item.name, item.value, env);
    }
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});

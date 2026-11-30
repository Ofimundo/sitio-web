const sql = require('mssql');
const fs = require('fs');
const path = require('path');

const envFile = fs.readFileSync(path.join(__dirname, '.env.local'), 'utf-8');
const env = {};
envFile.split(/\r?\n/).forEach(line => {
  const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
  if (match) {
    let value = match[2] || '';
    if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1);
    else if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1);
    env[match[1]] = value.trim();
  }
});

async function main() {
  const config = {
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    server: env.DB_SERVER,
    database: 'MI_CUENTA',
    options: {
      encrypt: false,
      trustServerCertificate: true,
    },
  };
  try {
    const pool = await sql.connect(config);
    const res = await pool.request().query("SELECT * FROM [MI_CUENTA].[dbo].[EUSRS] WHERE CRR LIKE '%brian.burgos%' OR CRR LIKE '%gmail%'");
    console.log("GMAIL OR BRIAN:", res.recordset);
    await pool.close();
  } catch (err) {
    console.error('SQL Error:', err);
  }
}
main();

import mysql from 'mysql2/promise';

let pool: mysql.Pool | null = null;

export const getDb = () => {
  if (!pool) {
    const requiredVars = ['DB_HOST', 'DB_USER', 'DB_PASSWORD', 'DB_NAME'];
    const missing = requiredVars.filter(v => !process.env[v]);

    if (missing.length > 0) {
      console.warn(`Missing database environment variables: ${missing.join(', ')}. Database features may not work.`);
      return null;
    }

    pool = mysql.createPool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: parseInt(process.env.DB_PORT || '3306'),
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    console.log('MySQL Connection Pool created.');
  }
  return pool;
};

export const query = async (sql: string, params?: any[]) => {
  const db = getDb();
  if (!db) throw new Error('Database not initialized. Please check your environment variables.');
  const [results] = await db.execute(sql, params);
  return results;
};

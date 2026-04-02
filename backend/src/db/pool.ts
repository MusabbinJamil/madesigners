import pg from 'pg';

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL || 'postgresql://musab:postgres@localhost:5432/ad_agency',
});

export default pool;

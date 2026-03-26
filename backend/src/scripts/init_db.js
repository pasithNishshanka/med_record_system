import pkg from "pg";
const { Client } = pkg;

const run = async () => {
  // 1. Connect to default db 'postgres' to create 'ehr_system'
  const client1 = new Client({
    user: "postgres",
    host: "localhost",
    password: "123",
    port: 5432,
    database: "postgres"
  });

  try {
    await client1.connect();
    const res = await client1.query("SELECT datname FROM pg_catalog.pg_database WHERE lower(datname) = lower('ehr_system');");
    if (res.rowCount === 0) {
      console.log("Creating database ehr_system...");
      await client1.query("CREATE DATABASE ehr_system");
      console.log("Created successfully.");
    } else {
      console.log("Database ehr_system already exists.");
    }
  } catch (err) {
    console.error("Error creating database:", err);
    return;
  } finally {
    await client1.end();
  }

  // 2. Connect to 'ehr_system' to create tables
  const client2 = new Client({
    user: "postgres",
    host: "localhost",
    password: "123",
    port: 5432,
    database: "ehr_system"
  });

  try {
    await client2.connect();
    console.log("Creating table 'doctors'...");
    await client2.query(`
      CREATE TABLE IF NOT EXISTS doctors (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(255) UNIQUE NOT NULL,
        registration_id VARCHAR(100) UNIQUE NOT NULL,
        status VARCHAR(50) DEFAULT 'active',
        name VARCHAR(255)
      )
    `);

    console.log("Creating table 'otp_codes'...");
    await client2.query(`
      CREATE TABLE IF NOT EXISTS otp_codes (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) NOT NULL,
        otp VARCHAR(10) NOT NULL,
        expires_at TIMESTAMP NOT NULL
      )
    `);

    console.log("Inserting test doctor (test@doctor.com / DOC123)...");
    await client2.query(`
      INSERT INTO doctors (email, registration_id, status)
      VALUES ('test@doctor.com', 'DOC123', 'active')
      ON CONFLICT (email) DO NOTHING
    `);
    
    console.log("Database initialization complete.");
  } catch (err) {
    console.error("Error setting up tables:", err);
  } finally {
    await client2.end();
  }
};

run();

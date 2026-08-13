import neo4j from 'neo4j-driver';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.COGNODB_URI || '';
const user = process.env.COGNODB_USER || 'cognodb';
const password = process.env.COGNODB_PASSWORD || '';

// ESM / CommonJS Compatibility Fix
const neo4jInstance = (neo4j as any).default || neo4j;

if (!uri || !password) {
  console.error('❌ COGNODB_URI or COGNODB_PASSWORD is missing in .env file!');
}

export const driver = neo4jInstance.driver(
  uri,
  neo4jInstance.auth.basic(user, password)
);
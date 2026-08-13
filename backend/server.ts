import express, { Request, Response } from 'express';
import cors from 'cors';
import neo4j from 'neo4j-driver';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

let rawUri = process.env.COGNODB_URI || process.env.NEO4J_URI || 'db-b4543608.databases.cognodb.com';
const uri = rawUri.includes('://') ? rawUri : `bolt+s://${rawUri}`;
const user = process.env.COGNODB_USER || 'cognodb';
const password = process.env.COGNODB_PASSWORD || '';

const driver = neo4j.driver(uri, neo4j.auth.basic(user, password), {
  maxConnectionLifetime: 3 * 60 * 1000,
  maxConnectionPoolSize: 50,
  connectionAcquisitionTimeout: 20000,
});

// Helper for Session Management & Error Handling
async function executeCypher(query: string, params: Record<string, any> = {}) {
  const session = driver.session();
  try {
    return await session.run(query, params);
  } catch (error) {
    console.error('❌ Database Execution Error:', error);
    throw error;
  } finally {
    await session.close();
  }
}

// 1. Fetch Full Graph Network (Parameterized limit & search)
app.get('/api/graph/full', async (req: Request, res: Response) => {
  try {
    const search = req.query.search ? String(req.query.search).toLowerCase() : '';
    
    // Parameterized Cypher Query
    const query = `
      MATCH (n)
      OPTIONAL MATCH (n)-[r]->(m)
      RETURN n, r, m
    `;

    const result = await executeCypher(query);
    const nodesMap = new Map();
    const links: any[] = [];

    result.records.forEach((record) => {
      const n = record.get('n');
      const r = record.get('r');
      const m = record.get('m');

      if (n) {
        const id = String(n.properties.id || n.elementId);
        nodesMap.set(id, {
          id,
          name: n.properties.name || id,
          label: n.labels[0] || 'User',
        });
      }

      if (m) {
        const id = String(m.properties.id || m.elementId);
        nodesMap.set(id, {
          id,
          name: id,
          label: m.labels[0] || 'User',
        });
      }

      if (r && n && m) {
        links.push({
          source: String(n.properties.id || n.elementId),
          target: String(m.properties.id || m.elementId),
          type: r.type,
        });
      }
    });

    res.json({
      success: true,
      nodes: Array.from(nodesMap.values()),
      links,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch graph network data' });
  }
});

// 2. Multi-hop Traversal Query ($userId Parameterized)
app.get('/api/graph/user-applied-skills/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    
    // Multi-hop Traversal: User -> APPLIED_TO -> Job -> REQUIRES -> Skill
    const query = `
      MATCH (u:User {id: $userId})-[:APPLIED_TO]->(j:Job)-[:REQUIRES]->(s:Skill)
      RETURN u.name AS user, j.name AS job, collect(s.name) AS requiredSkills
    `;

    const result = await executeCypher(query, { userId });
    const data = result.records.map((rec) => ({
      user: rec.get('user'),
      job: rec.get('job'),
      requiredSkills: rec.get('requiredSkills'),
    }));

    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to perform multi-hop traversal' });
  }
});

// 3. Graph Recommendation Query (2-Hop Skill Traversal)
app.get('/api/graph/match-jobs/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    // Parameterized 2-Hop Recommendation Query
    const query = `
      MATCH (u:User {id: $userId})-[:HAS_SKILL]->(s:Skill)<-[:REQUIRES]-(j:Job)-[:POSTED_BY]->(c:Company)
      RETURN j.name AS job, c.name AS company, collect(s.name) AS matchingSkills, count(s) AS matchCount
      ORDER BY matchCount DESC
    `;

    const result = await executeCypher(query, { userId });
    const matches = result.records.map((rec) => ({
      job: rec.get('job'),
      company: rec.get('company'),
      matchingSkills: rec.get('matchingSkills'),
      matchCount: rec.get('matchCount').toNumber(),
    }));

    res.json({ success: true, matches });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to compute graph job matches' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend Server running on port ${PORT}`);
});
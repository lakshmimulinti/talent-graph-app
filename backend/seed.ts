import dotenv from 'dotenv';

dotenv.config();

import neo4j from 'neo4j-driver';

// Read CognoDB credentials only from environment variables
const uri = process.env.COGNODB_URI || '';
const user = process.env.COGNODB_USER || 'cognodb';
const password = process.env.COGNODB_PASSWORD || '';

if (!uri || !password) {
  console.error(
    '❌ COGNODB_URI or COGNODB_PASSWORD is missing in the .env file!'
  );
  process.exit(1);
}

if (!uri.includes('://')) {
  console.error(
    '❌ Error: COGNODB_URI must include a protocol scheme like bolt+s://'
  );
  process.exit(1);
}

const driver = neo4j.driver(
  uri,
  neo4j.auth.basic(user, password)
);

async function seedDatabase() {
  const session = driver.session();

  try {
    // ============================================================
    // 1. CLEAR EXISTING DATABASE
    // ============================================================

    console.log('🌱 Clearing existing database records...');

    await session.run(`
      MATCH (n)
      DETACH DELETE n
    `);

    console.log('✅ Existing database records cleared.');

    // ============================================================
    // 2. CREATE NODES AND RELATIONSHIPS
    // ============================================================

    console.log(
      '🌱 Seeding JobGraph nodes and relationships to CognoDB...'
    );

    const seedCypher = `
      // ==========================================================
      // USER
      // ==========================================================

      CREATE (you:User {
        id: 'you',
        name: 'You',
        label: 'User'
      })

      // ==========================================================
      // JOBS
      // ==========================================================

      CREATE (j1:Job {
        id: 'j1',
        name: 'Frontend Developer',
        label: 'Job'
      })

      CREATE (j2:Job {
        id: 'j2',
        name: 'Full Stack Dev',
        label: 'Job'
      })

      CREATE (j3:Job {
        id: 'j3',
        name: 'Backend Developer',
        label: 'Job'
      })

      CREATE (j4:Job {
        id: 'j4',
        name: 'DevOps Engineer',
        label: 'Job'
      })

      // ==========================================================
      // COMPANIES
      // ==========================================================

      CREATE (c1:Company {
        id: 'c1',
        name: 'TechCorp Inc.',
        label: 'Company'
      })

      CREATE (c2:Company {
        id: 'c2',
        name: 'CodeSolutions',
        label: 'Company'
      })

      CREATE (c3:Company {
        id: 'c3',
        name: 'InnovateSoft',
        label: 'Company'
      })

      CREATE (c4:Company {
        id: 'c4',
        name: 'CloudTech',
        label: 'Company'
      })

      // ==========================================================
      // SKILLS
      // ==========================================================

      CREATE (s1:Skill {
        id: 's1',
        name: 'React',
        label: 'Skill'
      })

      CREATE (s2:Skill {
        id: 's2',
        name: 'JavaScript',
        label: 'Skill'
      })

      CREATE (s3:Skill {
        id: 's3',
        name: 'Node.js',
        label: 'Skill'
      })

      CREATE (s4:Skill {
        id: 's4',
        name: 'Express.js',
        label: 'Skill'
      })

      CREATE (s5:Skill {
        id: 's5',
        name: 'HTML',
        label: 'Skill'
      })

      CREATE (s6:Skill {
        id: 's6',
        name: 'CSS',
        label: 'Skill'
      })

      CREATE (s7:Skill {
        id: 's7',
        name: 'TypeScript',
        label: 'Skill'
      })

      CREATE (s8:Skill {
        id: 's8',
        name: 'Python',
        label: 'Skill'
      })

      CREATE (s9:Skill {
        id: 's9',
        name: 'Django',
        label: 'Skill'
      })

      CREATE (s10:Skill {
        id: 's10',
        name: 'PostgreSQL',
        label: 'Skill'
      })

      CREATE (s11:Skill {
        id: 's11',
        name: 'AWS',
        label: 'Skill'
      })

      CREATE (s12:Skill {
        id: 's12',
        name: 'Docker',
        label: 'Skill'
      })

      CREATE (s13:Skill {
        id: 's13',
        name: 'Kubernetes',
        label: 'Skill'
      })

      // ==========================================================
      // USER → SKILL
      // User's current skills
      // ==========================================================

      CREATE (you)-[:HAS_SKILL]->(s1)
      CREATE (you)-[:HAS_SKILL]->(s2)
      CREATE (you)-[:HAS_SKILL]->(s3)
      CREATE (you)-[:HAS_SKILL]->(s7)

      // ==========================================================
      // USER → JOB
      // Applications and interests
      // ==========================================================

      CREATE (you)-[:APPLIED_TO]->(j1)
      CREATE (you)-[:APPLIED_TO]->(j2)
      CREATE (you)-[:APPLIED_TO]->(j3)

      CREATE (you)-[:INTERESTED_IN]->(j4)

      // ==========================================================
      // JOB → COMPANY
      // ==========================================================

      CREATE (j1)-[:POSTED_BY]->(c1)
      CREATE (j2)-[:POSTED_BY]->(c2)
      CREATE (j3)-[:POSTED_BY]->(c3)
      CREATE (j4)-[:POSTED_BY]->(c4)

      // ==========================================================
      // JOB → SKILL
      // Required skills
      // ==========================================================

      // Frontend Developer
      CREATE (j1)-[:REQUIRES]->(s5)
      CREATE (j1)-[:REQUIRES]->(s6)
      CREATE (j1)-[:REQUIRES]->(s7)

      // Full Stack Developer
      CREATE (j2)-[:REQUIRES]->(s1)
      CREATE (j2)-[:REQUIRES]->(s2)
      CREATE (j2)-[:REQUIRES]->(s3)
      CREATE (j2)-[:REQUIRES]->(s4)

      // Backend Developer
      CREATE (j3)-[:REQUIRES]->(s8)
      CREATE (j3)-[:REQUIRES]->(s9)
      CREATE (j3)-[:REQUIRES]->(s10)

      // DevOps Engineer
      CREATE (j4)-[:REQUIRES]->(s11)
      CREATE (j4)-[:REQUIRES]->(s12)
      CREATE (j4)-[:REQUIRES]->(s13)
    `;

    await session.run(seedCypher);

    console.log('==========================================');
    console.log('✅ JobGraph AI Database Seeded Successfully!');
    console.log('==========================================');

    // ============================================================
    // 3. VERIFY DATABASE
    // ============================================================

    const nodeResult = await session.run(`
      MATCH (n)
      RETURN count(n) AS totalNodes
    `);

    const relationshipResult = await session.run(`
      MATCH ()-[r]->()
      RETURN count(r) AS totalRelationships
    `);

    const totalNodes = nodeResult.records[0]
      .get('totalNodes')
      .toInt();

    const totalRelationships = relationshipResult.records[0]
      .get('totalRelationships')
      .toInt();

    console.log(`📦 Total Nodes: ${totalNodes}`);
    console.log(`🔗 Total Relationships: ${totalRelationships}`);

  } catch (error) {
    console.error('❌ Error Seeding Database:', error);
    process.exitCode = 1;
  } finally {
    await session.close();
    await driver.close();
  }
}

seedDatabase();
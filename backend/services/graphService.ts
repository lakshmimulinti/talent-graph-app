// import { driver } from '../config/cognodb';
import {driver} from '../config/cognodb'
import { GraphData } from '../types/graph';

export class GraphService {
  static async getFullGraph(): Promise<GraphData> {
    const session = driver.session();
    try {
      const result = await session.run(
        `MATCH (n)-[r]->(m) 
         RETURN n, r, m LIMIT 100`
      );
      
      const nodesMap = new Map();
      const links: any[] = [];

      result.records.forEach(record => {
        const source = record.get('n');
        const target = record.get('m');
        const rel = record.get('r');

        const sourceId = source.elementId || source.identity.toString();
        const targetId = target.elementId || target.identity.toString();

        nodesMap.set(sourceId, {
          id: sourceId,
          name: source.properties.name,
          label: source.labels[0],
          ...source.properties
        });

        nodesMap.set(targetId, {
          id: targetId,
          name: target.properties.name,
          label: target.labels[0],
          ...target.properties
        });

        links.push({
          source: sourceId,
          target: targetId,
          type: rel.type
        });
      });

      return {
        nodes: Array.from(nodesMap.values()),
        links
      };
    } finally {
      await session.close();
    }
  }

  // Multi-hop Traversal Query (2-hop network search)
  static async searchReferrals(userId: string, skillName: string) {
    const session = driver.session();
    try {
      const result = await session.run(
        `MATCH (me:User {id: $userId})-[:CONNECTED_TO*1..2]-(candidate:User)-[:HAS_SKILL]->(s:Skill {name: $skillName})
         WHERE me <> candidate
         RETURN candidate, s`,
        { userId, skillName }
      );

      return result.records.map(record => ({
        candidate: record.get('candidate').properties,
        skill: record.get('s').properties
      }));
    } finally {
      await session.close();
    }
  }
}
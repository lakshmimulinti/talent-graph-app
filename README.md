# 🚀 JobGraph AI - Talent & Graph Relationship Platform

🎥 **Watch Project Demo Video:** [Click here to watch the demo](https://drive.google.com/file/d/1DxbvbJSpSJdugcEkNkI6BVk4D4wVEOQa/view?usp=sharing)  
🌐 **Live Application:** [https://talent-graph-frontend.onrender.com/](https://talent-graph-frontend.onrender.com/)

JobGraph AI is a full-stack web application built using **React**, **Node.js/Express**, and **CognoDB Cloud (Neo4j Graph Database)**. It visualizes career connections, job applications, and skill matching through multi-hop graph traversals.

---

## 📐 Data Model Diagram

```text
       ┌─────────────┐
       │   Company   │
       └──────▲──────┘
              │ [POSTED_BY]
       ┌──────┴──────┐
       │     Job     │
       └▲───────────▲┘
        │           │
[APPLIED_TO]   [REQUIRES]
        │           │
 ┌──────┴──────┐   ┌┴────────────┐
 │    User     ├───►    Skill    │
 └─────────────┘   └─────────────┘
          [HAS_SKILL]




Nodes & Properties:User: Represents job candidates (id, name)Job: Represents software roles (id, name)Skill: Represents technical proficiencies (id, name)Company: Represents hiring organizations (id, name)

Relationships:(:User)-[:APPLIED_TO]->(:Job)(:User)-[:HAS_SKILL]->(:Skill)(:Job)-[:REQUIRES]->(:Skill)(:Job)-[:POSTED_BY]->(:Company)


📊 SQL vs. Graph Cypher Traversal ComparisonScenario: Find jobs matching a user's skills, ordered by the highest number of matching skills.1. Traditional Relational SQL Query (Requires 5 Tables & 4 JOINs)SQLSELECT 
    j.job_id,
    j.job_title,
    c.company_name,
    COUNT(s.skill_id) AS matching_skills_count,
    GROUP_CONCAT(s.skill_name) AS matching_skills
FROM users u
INNER JOIN user_skills us ON u.user_id = us.user_id
INNER JOIN skills s ON us.skill_id = s.skill_id
INNER JOIN job_skills js ON s.skill_id = js.skill_id
INNER JOIN jobs j ON js.job_id = j.job_id
INNER JOIN companies c ON j.company_id = c.company_id
WHERE u.user_id = 'you'
GROUP BY j.job_id, j.job_title, c.company_name
ORDER BY matching_skills_count DESC;


2. Elegant Cypher Graph Query (Direct Pointer Traversal)CypherMATCH (u:User {id: 'you'})-[:HAS_SKILL]->(s:Skill)<-[:REQUIRES]-(j:Job)-[:POSTED_BY]->(c:Company)
RETURN j.name AS job, 
       c.name AS company, 
       collect(s.name) AS matchingSkills, 
       count(s) AS matchCount
ORDER BY matchCount DESC;
Key Advantage:Relational databases require $O(N^2)$ table scans and repeated JOIN operations across 5 normalized tables. Graph databases utilize index-free adjacency to traverse direct pointer links in $O(1)$ time per relationship hop.

⚡ Important Graph Queries (Cypher Traversals)Query 1 — User's Applied Jobs (1-Hop)CypherMATCH (u:User {id: 'you'})-[:APPLIED_TO]->(j:Job)
RETURN u.name AS user, j.name AS job;


Query 2 — Jobs & Required Skills (1-Hop)CypherMATCH (j:Job)-[:REQUIRES]->(s:Skill)
RETURN j.name AS job, collect(s.name) AS requiredSkills;


Query 3 — Multi-Hop Traversal (2-Hop: User ➔ Job ➔ Skill)CypherMATCH (u:User {id: 'you'})-[:APPLIED_TO]->(j:Job)-[:REQUIRES]->(s:Skill)
RETURN u.name AS user, j.name AS job, collect(s.name) AS requiredSkills;


🛠️ Architecture & FeaturesInteractive Visualization: Real-time canvas representation of jobs, skills, companies, and candidates.Dynamic Search Highlighting: Live filtering and highlighting of connected node clusters on search.Parameterized Backend: Express API handlers parameterized to prevent Cypher injection.Resilient UX States: Explicit React handling for Loading, Error, and Empty search states.⚙️ Local Setup InstructionsPrerequisitesNode.js (v18+ recommended)CognoDB Cloud or Neo4j Database Instance1. Environment SetupCreate a .env file in the backend/ directory:Code snippetCOGNODB_URI=bolt+s://db-b4543608.databases.cognodb.com
COGNODB_USER=cognodb
COGNODB_PASSWORD=your_actual_password_here
PORT=5000


2. Backend SetupBashcd backend
npm install
npm run seed   # Seeds CognoDB graph nodes and relationships
npm start      # Starts Express API server on port 5000


3. Frontend SetupBashcd frontend
npm install
npm start      # Starts React Development Server on port 3000

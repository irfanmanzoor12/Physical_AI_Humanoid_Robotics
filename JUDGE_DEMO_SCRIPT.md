# Judge Demo Script — Physical AI Textbook
## 5-Minute Complete Demonstration

**Project**: AI-Native Textbook with RAG, Authentication, Personalization, and Urdu Translation
**Time**: 5 minutes
**Prerequisites**: Docker, Python 3.12+, Node.js 18+, PostgreSQL

---

## Setup (One-Time, ~10 minutes)

### 1. Start Qdrant Vector Database
```bash
docker run -d -p 6333:6333 qdrant/qdrant
```
Verify: `curl http://localhost:6333/health` → should return `{"status":"ok"}`

### 2. Configure RAG Backend
```bash
cd rag
cp .env.example .env
# Edit .env and add your OpenAI API key:
# OPENAI_API_KEY=sk-...
pip install -r requirements.txt
```

### 3. Start RAG Backend
```bash
uvicorn app.main:app --reload
```
Runs on: `http://localhost:8000`
Verify: `curl http://localhost:8000/health` → `{"status":"healthy"}`

### 4. Ingest Textbook Content
```bash
curl -X POST http://localhost:8000/ingest \
  -H "Content-Type: application/json" \
  -d '{"docs_path": "../docs"}'
```
Expected: `{"status":"success","files_processed":6,"chunks_created":~40}`

### 5. Setup Frontend
```bash
cd ../frontend
cp .env.local.example .env.local
# Edit .env.local and update DATABASE_URL with your PostgreSQL connection:
# DATABASE_URL=postgresql://user:password@localhost:5432/physical_ai_textbook
npm install
```

### 6. Start Frontend
```bash
npm run dev
```
Runs on: `http://localhost:3000`

---

## Live Demonstration (5 Minutes)

### **Minute 1: Authentication & Profile Setup**

**Action**: Open `http://localhost:3000` in browser

**Show**:
1. Click "Create Account"
2. Fill form:
   - Email: `judge@hackathon.demo`
   - Password: `Demo2025!`
   - Name: `Judge Demo`
   - AI/ML Experience: **Beginner**
   - Robotics Background: **Hobbyist**
   - Language: **English**
3. Click "Sign Up" → Redirected to home page

**Judge Sees**: User account created with learning profile

---

### **Minute 2: Personalized RAG (Beginner Level)**

**Action**: Click "Ask Questions (RAG Chat)"

**Show**:
1. Personalization status displayed:
   - AI Level: beginner
   - Robotics Background: hobbyist
   - Language: English
2. Enter question: `What is Physical AI?`
3. Click "Ask Question"

**Expected Answer Style**:
- Simple explanations with analogies
- Practical examples emphasized
- Source citations at bottom with relevance scores
- Example: "Physical AI is like giving a robot a brain that must work in the real world..." (beginner-friendly)

**Judge Sees**:
- Context-only answering (cites sources)
- Beginner-appropriate language
- Practical examples for hobbyist background

---

### **Minute 3: Personalization Test (Expert Level)**

**Action**: Click "Edit Profile"

**Show**:
1. Change AI/ML Experience to **Expert**
2. Change Robotics Background to **Academic**
3. Click "Save Changes" → Success message
4. Return to RAG chat
5. Ask **same question**: `What is Physical AI?`

**Expected Answer Style**:
- Technical precision emphasized
- Theoretical foundations highlighted
- More concise, assumes prior knowledge
- Example: "Physical AI addresses the fundamental challenge of coupling computational intelligence with embodied systems..." (expert-friendly)

**Judge Sees**:
- Same retrieved chunks (retrieval unchanged)
- Different interpretation style (prompt conditioning)
- Academic terminology and theory emphasis

---

### **Minute 4: Urdu Translation with Technical Terms**

**Action**: Still in Profile page

**Show**:
1. Change Preferred Language to **اردو (Urdu)**
2. Click "Save Changes"
3. Return to RAG chat
4. Ask new question: `What are the main types of sensors used in robots?`

**Expected Answer**:
- Urdu text with technical terms in parenthetical format
- Example: "روبوٹ میں سینسر (sensor) استعمال ہوتے ہیں جو محرک (actuator) کو کنٹرول کرتے ہیں..."
- Numbers, source citations unchanged
- "Translated to Urdu" badge visible

**Judge Sees**:
- Full Urdu translation
- Technical terms preserved: "سینسر (sensor)", "محرک (actuator)"
- Source metadata still in English (file paths, module names)

---

### **Minute 5: Verification of Core Requirements**

**Show (Quick Review)**:

1. **Context-Only Answering**:
   - Scroll to bottom of any answer → Source citations present
   - Sources show module, chapter, section, relevance score
   - If asked out-of-scope question: "I cannot find this information in the retrieved sections"

2. **Authentication Gating**:
   - Sign out → Try to access `/chat` → Redirected to sign in
   - Demonstrates auth enforcement

3. **Book Content Integrity**:
   ```bash
   git status docs/
   # Output: "nothing to commit, working tree clean"
   ```
   - Zero modifications to textbook content

4. **Code Transparency**:
   - Open `rag/app/query.py` → Show personalization logic (lines 7-38)
   - Show translation call (line 123-124)
   - Show context-only prompt (lines 11-20)

---

## Key Points to Emphasize

✅ **Complete Implementation**: All mandatory features working (RAG, auth, personalization, translation)
✅ **Context-Only Answering**: Every answer cites sources from textbook, no hallucination
✅ **Personalization**: Prompt conditioning only, retrieval logic unchanged
✅ **Technical Term Preservation**: Urdu translation uses parenthetical format
✅ **Production-Ready**: Error handling, auth gating, environment configuration
✅ **Constitutional Compliance**: Book content frozen, no scope drift

---

## Backup Demo (If Live Demo Fails)

### Test via cURL (Backend Only)

**Personalization Test:**
```bash
# Beginner query
curl -X POST http://localhost:8000/query \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What is Physical AI?",
    "ai_level": "beginner",
    "robotics_background": "hobbyist"
  }'

# Expert query (same question, different style)
curl -X POST http://localhost:8000/query \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What is Physical AI?",
    "ai_level": "expert",
    "robotics_background": "academic"
  }'
```

**Urdu Translation Test:**
```bash
curl -X POST http://localhost:8000/query \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What are sensors?",
    "preferred_language": "ur"
  }'
```

---

## Troubleshooting

**Qdrant not responding**: `docker ps` → Verify container running
**OpenAI errors**: Check `OPENAI_API_KEY` in `rag/.env`
**Database errors**: Verify PostgreSQL running, `DATABASE_URL` correct
**Port conflicts**: Ensure 3000, 6333, 8000 available

---

**Demo Complete**: All mandatory requirements demonstrated in 5 minutes.

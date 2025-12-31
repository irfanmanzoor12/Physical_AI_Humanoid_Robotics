#!/bin/bash

# Test script for RAG API
# Requires: Qdrant running on localhost:6333, API running on localhost:8000

echo "=== Testing Physical AI Textbook RAG API ==="
echo ""

# Test 1: Health check
echo "1. Health Check"
curl -s http://localhost:8000/health | python3 -m json.tool
echo ""
echo ""

# Test 2: Ingest documents
echo "2. Ingesting Documents"
curl -s -X POST http://localhost:8000/ingest \
  -H "Content-Type: application/json" \
  -d '{"docs_path": "../docs"}' | python3 -m json.tool
echo ""
echo ""

# Test 3: Query - in scope question
echo "3. Query: What is Physical AI?"
curl -s -X POST http://localhost:8000/query \
  -H "Content-Type: application/json" \
  -d '{"question": "What is Physical AI?", "top_k": 3}' | python3 -m json.tool
echo ""
echo ""

# Test 4: Query - ROS 2 question
echo "4. Query: What is ROS 2?"
curl -s -X POST http://localhost:8000/query \
  -H "Content-Type: application/json" \
  -d '{"question": "What is ROS 2?", "top_k": 3}' | python3 -m json.tool
echo ""
echo ""

# Test 5: Query - out of scope question
echo "5. Query: Explain SLAM algorithms (out of scope)"
curl -s -X POST http://localhost:8000/query \
  -H "Content-Type: application/json" \
  -d '{"question": "Explain SLAM algorithms in detail", "top_k": 3}' | python3 -m json.tool
echo ""

echo "=== Test Complete ==="

#!/usr/bin/env python3
"""
Webastra Audit API Test Suite
Tests all backend endpoints with realistic data
"""
import requests
import json
import time
import sys

# Base URL from environment
BASE_URL = "https://site-audit-pro-13.preview.emergentagent.com/api"

def print_section(title):
    print(f"\n{'='*80}")
    print(f"  {title}")
    print(f"{'='*80}\n")

def test_post_audit():
    """Test POST /api/audit with github.com"""
    print_section("TEST 1: POST /api/audit with github.com")
    
    try:
        url = f"{BASE_URL}/audit"
        payload = {"url": "github.com"}
        
        print(f"Request: POST {url}")
        print(f"Payload: {json.dumps(payload)}")
        print("⏳ Waiting for response (may take 15-90s for AI vision call)...")
        
        start_time = time.time()
        response = requests.post(url, json=payload, timeout=95)
        duration = time.time() - start_time
        
        print(f"✓ Response received in {duration:.1f}s")
        print(f"Status Code: {response.status_code}")
        
        if response.status_code != 200:
            print(f"❌ FAILED: Expected 200, got {response.status_code}")
            print(f"Response: {response.text[:500]}")
            return None
        
        data = response.json()
        
        # Validate required top-level keys
        required_keys = ['id', 'url', 'screenshot_url', 'meta', 'audit', 'created_at', 'duration_ms']
        missing_keys = [k for k in required_keys if k not in data]
        
        if missing_keys:
            print(f"❌ FAILED: Missing required keys: {missing_keys}")
            print(f"Available keys: {list(data.keys())}")
            return None
        
        print(f"✓ All top-level keys present: {required_keys}")
        
        # Validate URL normalization
        if not data['url'].startswith('https://'):
            print(f"❌ FAILED: URL not normalized to https://. Got: {data['url']}")
            return None
        print(f"✓ URL normalized: {data['url']}")
        
        # Validate audit structure
        audit = data.get('audit', {})
        required_audit_keys = [
            'brand_name', 'one_line_verdict', 'scores', 'score_explanations',
            'executive_summary', 'key_problems', 'ux_analysis', 'conversion_analysis',
            'mobile_experience', 'branding_trust', 'technical_experience',
            'ai_redesign_suggestions', 'predicted_impact', 'checklist'
        ]
        
        missing_audit_keys = [k for k in required_audit_keys if k not in audit]
        if missing_audit_keys:
            print(f"❌ FAILED: Missing audit keys: {missing_audit_keys}")
            print(f"Available audit keys: {list(audit.keys())}")
            return None
        
        print(f"✓ All audit keys present")
        
        # Validate scores object
        scores = audit.get('scores', {})
        required_scores = ['overall', 'ux', 'conversion', 'trust', 'mobile', 'performance', 'accessibility', 'brand_clarity']
        missing_scores = [s for s in required_scores if s not in scores]
        
        if missing_scores:
            print(f"❌ FAILED: Missing score keys: {missing_scores}")
            print(f"Available scores: {list(scores.keys())}")
            return None
        
        print(f"✓ All score keys present: {required_scores}")
        
        # Validate score values (0-100)
        for score_name, score_value in scores.items():
            if not isinstance(score_value, (int, float)) or score_value < 0 or score_value > 100:
                print(f"❌ FAILED: Score '{score_name}' has invalid value: {score_value} (must be 0-100)")
                return None
        
        print(f"✓ All scores are valid (0-100)")
        print(f"  Scores: overall={scores['overall']}, ux={scores['ux']}, conversion={scores['conversion']}, trust={scores['trust']}")
        
        # Validate key_problems is array
        if not isinstance(audit.get('key_problems'), list):
            print(f"❌ FAILED: key_problems is not an array")
            return None
        
        # Validate key_problems structure
        if audit['key_problems']:
            problem = audit['key_problems'][0]
            required_problem_keys = ['title', 'severity', 'impact', 'why_it_matters']
            missing_problem_keys = [k for k in required_problem_keys if k not in problem]
            if missing_problem_keys:
                print(f"❌ FAILED: key_problems[0] missing keys: {missing_problem_keys}")
                return None
        
        print(f"✓ key_problems structure valid ({len(audit['key_problems'])} problems)")
        
        # Validate ai_redesign_suggestions is array
        if not isinstance(audit.get('ai_redesign_suggestions'), list):
            print(f"❌ FAILED: ai_redesign_suggestions is not an array")
            return None
        
        print(f"✓ ai_redesign_suggestions is array ({len(audit['ai_redesign_suggestions'])} suggestions)")
        
        # Validate checklist is array
        if not isinstance(audit.get('checklist'), list):
            print(f"❌ FAILED: checklist is not an array")
            return None
        
        # Validate checklist structure
        if audit['checklist']:
            task = audit['checklist'][0]
            if 'task' not in task or 'priority' not in task:
                print(f"❌ FAILED: checklist[0] missing 'task' or 'priority'")
                return None
        
        print(f"✓ checklist structure valid ({len(audit['checklist'])} tasks)")
        
        # Validate predicted_impact
        predicted_impact = audit.get('predicted_impact', {})
        required_impact_keys = ['conversion_lift_estimate', 'trust_perception', 'timeline', 'narrative']
        missing_impact_keys = [k for k in required_impact_keys if k not in predicted_impact]
        if missing_impact_keys:
            print(f"❌ FAILED: predicted_impact missing keys: {missing_impact_keys}")
            return None
        
        print(f"✓ predicted_impact structure valid")
        
        print(f"\n✅ TEST 1 PASSED: POST /api/audit returned valid audit")
        print(f"   Audit ID: {data['id']}")
        print(f"   Brand: {audit['brand_name']}")
        print(f"   Verdict: {audit['one_line_verdict']}")
        
        return data['id']
        
    except requests.exceptions.Timeout:
        print(f"❌ FAILED: Request timed out after 95s")
        return None
    except requests.exceptions.RequestException as e:
        print(f"❌ FAILED: Request error: {e}")
        return None
    except json.JSONDecodeError as e:
        print(f"❌ FAILED: Invalid JSON response: {e}")
        print(f"Response text: {response.text[:500]}")
        return None
    except Exception as e:
        print(f"❌ FAILED: Unexpected error: {e}")
        import traceback
        traceback.print_exc()
        return None

def test_get_audit_by_id(audit_id):
    """Test GET /api/audit/{id}"""
    print_section(f"TEST 2: GET /api/audit/{audit_id}")
    
    try:
        url = f"{BASE_URL}/audit/{audit_id}"
        print(f"Request: GET {url}")
        
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code != 200:
            print(f"❌ FAILED: Expected 200, got {response.status_code}")
            print(f"Response: {response.text[:500]}")
            return False
        
        data = response.json()
        
        # Validate it has the same structure as POST response
        required_keys = ['id', 'url', 'screenshot_url', 'meta', 'audit', 'created_at', 'duration_ms']
        missing_keys = [k for k in required_keys if k not in data]
        
        if missing_keys:
            print(f"❌ FAILED: Missing required keys: {missing_keys}")
            return False
        
        if data['id'] != audit_id:
            print(f"❌ FAILED: ID mismatch. Expected {audit_id}, got {data['id']}")
            return False
        
        print(f"✓ Audit retrieved successfully")
        print(f"✓ ID matches: {data['id']}")
        print(f"✓ URL: {data['url']}")
        print(f"✓ Brand: {data['audit']['brand_name']}")
        
        print(f"\n✅ TEST 2 PASSED: GET /api/audit/:id returned correct audit")
        return True
        
    except Exception as e:
        print(f"❌ FAILED: {e}")
        import traceback
        traceback.print_exc()
        return False

def test_get_audits_list():
    """Test GET /api/audits"""
    print_section("TEST 3: GET /api/audits")
    
    try:
        url = f"{BASE_URL}/audits"
        print(f"Request: GET {url}")
        
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code != 200:
            print(f"❌ FAILED: Expected 200, got {response.status_code}")
            print(f"Response: {response.text[:500]}")
            return False
        
        data = response.json()
        
        if not isinstance(data, list):
            print(f"❌ FAILED: Expected array, got {type(data)}")
            return False
        
        print(f"✓ Response is an array")
        print(f"✓ Array length: {len(data)}")
        
        if len(data) < 1:
            print(f"❌ FAILED: Expected at least 1 audit, got {len(data)}")
            return False
        
        print(f"✓ At least 1 audit present")
        
        # Check first item structure
        first = data[0]
        if 'id' not in first or 'url' not in first or 'created_at' not in first:
            print(f"❌ FAILED: First item missing required keys")
            print(f"Available keys: {list(first.keys())}")
            return False
        
        print(f"✓ First item has required keys: id, url, created_at")
        print(f"  First audit: {first['url']} (id: {first['id']})")
        
        print(f"\n✅ TEST 3 PASSED: GET /api/audits returned valid array")
        return True
        
    except Exception as e:
        print(f"❌ FAILED: {e}")
        import traceback
        traceback.print_exc()
        return False

def test_get_stats():
    """Test GET /api/stats"""
    print_section("TEST 4: GET /api/stats")
    
    try:
        url = f"{BASE_URL}/stats"
        print(f"Request: GET {url}")
        
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code != 200:
            print(f"❌ FAILED: Expected 200, got {response.status_code}")
            print(f"Response: {response.text[:500]}")
            return False
        
        data = response.json()
        
        required_keys = ['websites_analyzed', 'improvements_generated', 'avg_score_lift']
        missing_keys = [k for k in required_keys if k not in data]
        
        if missing_keys:
            print(f"❌ FAILED: Missing required keys: {missing_keys}")
            print(f"Available keys: {list(data.keys())}")
            return False
        
        print(f"✓ All required keys present: {required_keys}")
        print(f"  websites_analyzed: {data['websites_analyzed']}")
        print(f"  improvements_generated: {data['improvements_generated']}")
        print(f"  avg_score_lift: {data['avg_score_lift']}")
        
        print(f"\n✅ TEST 4 PASSED: GET /api/stats returned valid stats")
        return True
        
    except Exception as e:
        print(f"❌ FAILED: {e}")
        import traceback
        traceback.print_exc()
        return False

def test_error_empty_body():
    """Test POST /api/audit with empty body"""
    print_section("TEST 5: POST /api/audit with empty body (error case)")
    
    try:
        url = f"{BASE_URL}/audit"
        payload = {}
        
        print(f"Request: POST {url}")
        print(f"Payload: {json.dumps(payload)}")
        
        response = requests.post(url, json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code != 400:
            print(f"❌ FAILED: Expected 400, got {response.status_code}")
            print(f"Response: {response.text[:500]}")
            return False
        
        data = response.json()
        error_msg = data.get('error', '').lower()
        
        if 'valid url' not in error_msg and 'url' not in error_msg:
            print(f"❌ FAILED: Error message doesn't mention 'valid URL'")
            print(f"Error message: {data.get('error')}")
            return False
        
        print(f"✓ Returned 400 status")
        print(f"✓ Error message mentions URL: {data.get('error')}")
        
        print(f"\n✅ TEST 5 PASSED: Empty body returns 400 with valid error")
        return True
        
    except Exception as e:
        print(f"❌ FAILED: {e}")
        import traceback
        traceback.print_exc()
        return False

def test_error_invalid_url():
    """Test POST /api/audit with invalid URL"""
    print_section("TEST 6: POST /api/audit with invalid URL (error case)")
    
    try:
        url = f"{BASE_URL}/audit"
        payload = {"url": "not a real url at all"}
        
        print(f"Request: POST {url}")
        print(f"Payload: {json.dumps(payload)}")
        
        response = requests.post(url, json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code != 400:
            print(f"❌ FAILED: Expected 400, got {response.status_code}")
            print(f"Response: {response.text[:500]}")
            return False
        
        data = response.json()
        
        print(f"✓ Returned 400 status")
        print(f"✓ Error message: {data.get('error')}")
        
        print(f"\n✅ TEST 6 PASSED: Invalid URL returns 400")
        return True
        
    except Exception as e:
        print(f"❌ FAILED: {e}")
        import traceback
        traceback.print_exc()
        return False

def main():
    print("\n" + "="*80)
    print("  WEBASTRA AUDIT API TEST SUITE")
    print("  Base URL: " + BASE_URL)
    print("="*80)
    
    results = {}
    audit_id = None
    
    # Test 1: POST /api/audit
    audit_id = test_post_audit()
    results['POST /api/audit'] = audit_id is not None
    
    # Test 2: GET /api/audit/:id (only if we have an ID)
    if audit_id:
        results['GET /api/audit/:id'] = test_get_audit_by_id(audit_id)
    else:
        print_section("TEST 2: SKIPPED (no audit ID from Test 1)")
        results['GET /api/audit/:id'] = False
    
    # Test 3: GET /api/audits
    results['GET /api/audits'] = test_get_audits_list()
    
    # Test 4: GET /api/stats
    results['GET /api/stats'] = test_get_stats()
    
    # Test 5: Error case - empty body
    results['POST /api/audit (empty body)'] = test_error_empty_body()
    
    # Test 6: Error case - invalid URL
    results['POST /api/audit (invalid URL)'] = test_error_invalid_url()
    
    # Summary
    print_section("TEST SUMMARY")
    
    passed = sum(1 for v in results.values() if v)
    total = len(results)
    
    for test_name, passed_test in results.items():
        status = "✅ PASS" if passed_test else "❌ FAIL"
        print(f"{status}  {test_name}")
    
    print(f"\n{'='*80}")
    print(f"  TOTAL: {passed}/{total} tests passed")
    print(f"{'='*80}\n")
    
    if passed == total:
        print("🎉 ALL TESTS PASSED!")
        sys.exit(0)
    else:
        print(f"⚠️  {total - passed} test(s) failed")
        sys.exit(1)

if __name__ == '__main__':
    main()

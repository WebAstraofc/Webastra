#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================

user_problem_statement: "Build Webastra — an AI-powered Website Growth Audit platform that analyzes any URL and returns a premium UX/conversion/trust/branding/performance audit (overall + 7 sub-scores, problems, AI redesign suggestions, predicted impact, checklist). Uses GPT-4o vision via Emergent LLM key. Landing page in navy + yellow accent (Webastra branding) with hero, social proof, features, how-it-works, pricing, FAQ."

backend:
  - task: "POST /api/audit (vision-powered audit engine)"
    implemented: true
    working: true
    file: "app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: true
          agent: "main"
          comment: "Implemented: accepts {url}, normalizes URL, fetches HTML metadata (title, description, h1/h2, CTAs, viewport, forms, images/alt), generates free thum.io screenshot URL, calls OpenAI GPT-4o via Emergent LLM proxy (baseURL https://integrations.emergentagent.com/llm with fallback /v1) using response_format json_object. Stores result in MongoDB collection 'audits' and returns full audit JSON with brand_name, one_line_verdict, scores (overall/ux/conversion/trust/mobile/performance/accessibility/brand_clarity), key_problems, ux_analysis, conversion_analysis, mobile_experience, branding_trust, technical_experience, ai_redesign_suggestions, predicted_impact, checklist. Verified via curl on stripe.com — returned in 17s with overall=88, trust=92, brand_clarity=95 and specific recommendations."
  - task: "GET /api/audit/:id"
    implemented: true
    working: "NA"
    file: "app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "medium"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Fetches stored audit by UUID id from MongoDB."
  - task: "GET /api/audits (list)"
    implemented: true
    working: "NA"
    file: "app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "low"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Lists 20 most recent audits (id/url/created_at)."
  - task: "GET /api/stats"
    implemented: true
    working: "NA"
    file: "app/api/[[...path]]/route.js"
    stuck_count: 0
    priority: "low"
    needs_retesting: true
    status_history:
        - working: "NA"
          agent: "main"
          comment: "Returns landing page social-proof counters."
  - task: "GET /api/audit/:id/pdf (PDF export)"
    implemented: true
    working: true
    file: "app/api/[[...path]]/route.js + lib/pdf-report.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        - working: true
          agent: "main"
          comment: "Uses @react-pdf/renderer to generate a multi-page branded PDF report. Pages: Cover (navy + score ring), Executive Summary + scorecards, Homepage screenshot (embedded as data URL fetched server-side), Key Problems, UX/Conversion analysis, Mobile/Branding, AI Redesign Suggestions, Predicted Impact + Checklist + CTA. Returns application/pdf with Content-Disposition: attachment. Verified: 977KB valid %PDF-1.3 generated in 2s for vercel.com, 629KB in 3s for github.com."
  - task: "GET /r/:id (public shareable audit link)"
    implemented: true
    working: true
    file: "app/r/[id]/page.js"
    stuck_count: 0
    priority: "medium"
    needs_retesting: true
    status_history:
        - working: true
          agent: "main"
          comment: "Public client-side page that fetches audit by id and renders a clean shareable view. HTTP 200 verified."

frontend:
  - task: "Landing page + audit results UI"
    implemented: true
    working: true
    file: "app/page.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        - working: true
          agent: "main"
          comment: "Premium Webastra-branded UI (navy + #f5a623 accent). Hero with URL input, animated dashboard preview (ScoreRing + MiniScore + AI recommendation card), social proof, 8 feature cards, how-it-works, 3-tier pricing, FAQ, footer. Audit results page with hero score, screenshot, 7 score cards, key problems, UX/conversion/mobile/branding sections, AI redesign suggestions, predicted impact + narrative, improvement checklist, CTAs to book strategy call / get redesign / download report. Verified landing page renders correctly via screenshot."

metadata:
  created_by: "main_agent"
  version: "1.0"
  test_sequence: 1
  run_ui: false

test_plan:
  current_focus:
    - "POST /api/audit (vision-powered audit engine)"
    - "GET /api/audit/:id"
    - "GET /api/audits (list)"
    - "GET /api/stats"
  stuck_tasks: []
  test_all: false
  test_priority: "high_first"

agent_communication:
    - agent: "main"
      message: "MVP complete. Test the audit API end-to-end: POST /api/audit with a real URL like {\"url\":\"github.com\"} should return within ~30s with all keys: id, url, screenshot_url, meta, audit (with scores object containing overall/ux/conversion/trust/mobile/performance/accessibility/brand_clarity all 0-100, plus key_problems[], ux_analysis, conversion_analysis, mobile_experience, branding_trust, ai_redesign_suggestions[], predicted_impact, checklist[]). Then GET /api/audit/{id} should return the same doc. Then GET /api/audits returns array. Then GET /api/stats returns counters. Also test error cases: POST /api/audit with empty body -> 400, with invalid url -> 400."
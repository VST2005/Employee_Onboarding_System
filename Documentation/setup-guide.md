# ServiceNow Employee Onboarding System - Setup Guide

## 📌 Objective
Deploy a custom Employee Onboarding Automation System in ServiceNow App Engine Studio.

---

# 🛠️ PHASE 1: Application Setup
## Create App:
- Name: Employee Onboarding System
- Scope: x_onb / custom scoped app

---

# 🗂️ PHASE 2: Custom Tables

## 1. Onboarding Request
### Fields:
- first_name (String)
- last_name (String)
- email (Email/String)
- department (String)
- position (String)
- manager (String)
- onboarding_start_date (Date)
- onboarding_end_date (Date)
- status (String/Choice)
- approval_comments (Text)
- it_assets_required (Boolean)

---

## 2. Employee Record
### Fields:
- first_name
- last_name
- email
- department
- manager
- start_date
- role
- employee_id
- onboarding_request
- status

---

## 3. Onboarding Task
### Fields:
- onboarding_request
- task_type
- assigned_team
- status
- completion_date
- completion_notes

---

# 🔄 PHASE 3: Business Rule
## Trigger:
When:
Pending → Approved

### Actions:
- Create Employee Record
- Create IT Setup Task
- Create HR Docs Task
- Create Training Task

---

# 📊 PHASE 4: Dashboard
## Widgets:
### Approved Onboarding Requests
### Employee Records
### Pending Tasks
### Task Distribution

---

# 🧪 TEST CASE
## Sample:
John Doe → Pending → Approved

### Expected:
- Employee Record Created
- 3 Tasks Created
- Dashboard Updated

---

# 🏆 Resume Highlight
Designed and automated a ServiceNow Employee Onboarding System with custom workflow automation, employee lifecycle management, and dashboard reporting.
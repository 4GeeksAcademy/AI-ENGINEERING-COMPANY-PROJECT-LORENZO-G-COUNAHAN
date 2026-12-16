# Test Data — Incidents Analyzer

## Generate Test CSV

The `incidents-brasaland.csv` file is **generated dynamically** using the `generate_test_data.py` script.

### Why Generated?

The test data contains **sensitive mock customer data** (fictional customer IDs, locations, etc.). To comply with organizational content policies, we generate this data at runtime rather than storing it in the repository.

### Quick Start

**Generate the test file:**

```bash
# Generate to scripts/ folder
python scripts/generate_test_data.py scripts/incidents-brasaland.csv

# Or generate to a specific location
python scripts/generate_test_data.py /path/to/incidents-brasaland.csv
```

### Test Data Specifications

Generated CSV contains **exactly 100 records** matching Context.md:

#### Valid Records (96)
| Category | Count | % |
|----------|-------|---|
| CUSTOMER_COMPLAINT | 29 | 30.2% |
| EQUIPMENT | 17 | 17.7% |
| SUPPLY | 22 | 22.9% |
| FOOD_QUALITY | 19 | 19.8% |
| STAFF | 9 | 9.4% |

#### Status Distribution (Valid)
| Status | Count | % |
|--------|-------|---|
| OPEN | 32 | 33.3% |
| CLOSED | 50 | 52.1% |
| DISCARDED | 14 | 14.6% |

#### Invalid Records (4)
- 1× Missing `location_id` (empty)
- 1× Invalid `category` (not in allowed list)
- 1× Empty/short `description` (< 5 chars)
- 1× `CLOSED` without `satisfaction_score`

#### Satisfaction Index
50 CLOSED cases with scores 1-5:
- Score 1 (Very Dissatisfied): 4 cases
- Score 2 (Dissatisfied): 6 cases
- Score 3 (Neutral): 12 cases
- Score 4 (Satisfied): 19 cases
- Score 5 (Very Satisfied): 9 cases
- **Average: 3.46 / 5.00**

### CSV Structure

```
incident_id,date,location_id,category,description,status,customer_id,satisfaction_score,reporter_id
BRS-000001,2024-01-15,COL-05,CUSTOMER_COMPLAINT,Incident description,...,OPEN,CLI-123456,,MGR-01
...
```

**9 fields:**
- `incident_id`: Format `BRS-XXXXXX`
- `date`: Format `YYYY-MM-DD`
- `location_id`: COL-01 to COL-10, FLA-01 to FLA-04
- `category`: One of 5 categories
- `description`: Text ≥ 5 characters (or empty for invalid records)
- `status`: OPEN, CLOSED, or DISCARDED
- `customer_id`: Optional, format `CLI-XXXXXX`
- `satisfaction_score`: 1-5 for CLOSED cases, empty otherwise
- `reporter_id`: Format `MGR-XX`

### Phase 1: Script Testing

The generated CSV is used to test `analyze.py`:

```bash
# 1. Generate test data
python scripts/generate_test_data.py scripts/incidents-brasaland.csv

# 2. Run the analysis script
python scripts/analyze.py scripts/incidents-brasaland.csv

# 3. Expected output metrics should match Context.md exactly
```

### Phase 2: Backend Testing

The same test data is used to validate the API endpoints:

```bash
# 1. Generate test data
python scripts/generate_test_data.py /tmp/incidents-brasaland.csv

# 2. Upload via API
curl -X POST -F "file=@/tmp/incidents-brasaland.csv" \
  http://localhost:8000/api/incidents/analyze
```

---

**Reference:** See [Context.md](../uis/IncidentsAnalyzer/Context.md) for complete data specifications.

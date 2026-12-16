#!/usr/bin/env python3
"""
Generate test data for incidents analyzer (Brasaland).

This script generates incidents-brasaland.csv with EXACT specifications:
- 100 records (96 valid + 4 invalid)
- Exact category distribution: 29, 17, 22, 19, 9
- Exact status distribution: 32, 50, 14 (across valid records)
- Exact satisfaction distribution: 4, 6, 12, 19, 9 (across 50 CLOSED valid records)
- Average satisfaction score: 3.46

Usage:
    python generate_test_data.py [output_path]

Default output: ./incidents-brasaland.csv
"""

import csv
import random
from datetime import datetime, timedelta

# Fixed seed for reproducibility
random.seed(42)

# Constants from Context.md
LOCATIONS = [f'COL-{i:02d}' for i in range(1, 11)] + [f'FLA-{i:02d}' for i in range(1, 5)]

# Exact distributions (96 valid records)
# Category: 29 + 17 + 22 + 19 + 9 = 96
CATEGORY_DIST = {
    'CUSTOMER_COMPLAINT': 29,
    'EQUIPMENT': 17,
    'SUPPLY': 22,
    'FOOD_QUALITY': 19,
    'STAFF': 9,
}

# Status distribution (96 valid records): 32 OPEN + 50 CLOSED + 14 DISCARDED = 96
# But we need to distribute these across categories...
# Let's use a simple round-robin with weights

# Satisfaction scores (50 CLOSED cases): sum = 4+6+12+19+9 = 50 cases
# Distribution: score 1→4, 2→6, 3→12, 4→19, 5→9
SATISFACTION_DIST = [1]*4 + [2]*6 + [3]*12 + [4]*19 + [5]*9

def generate_records():
    """Generate 96 valid + 4 invalid records."""
    records = []
    record_id = 1
    
    # Generate 96 valid records
    # Distribute categories
    category_index = 0
    closed_index = 0
    
    # Pre-computed status distribution for valid records
    # 32 OPEN, 50 CLOSED, 14 DISCARDED
    status_sequence = ['OPEN'] * 32 + ['CLOSED'] * 50 + ['DISCARDED'] * 14
    random.shuffle(status_sequence)
    
    for category, count in CATEGORY_DIST.items():
        for _ in range(count):
            status = status_sequence[category_index]
            category_index += 1
            
            satisfaction = ''
            if status == 'CLOSED':
                # Assign from pre-computed satisfaction distribution
                satisfaction = SATISFACTION_DIST[closed_index]
                closed_index += 1
            
            records.append({
                'incident_id': f'BRS-{record_id:06d}',
                'date': (datetime(2024, 1, 1) + timedelta(days=random.randint(0, 29))).strftime('%Y-%m-%d'),
                'location_id': random.choice(LOCATIONS),
                'category': category,
                'description': f'Incident description for {category} - {record_id}',
                'status': status,
                'customer_id': f'CLI-{random.randint(100000, 999999):06d}' if random.random() > 0.3 else '',
                'satisfaction_score': str(satisfaction) if satisfaction else '',
                'reporter_id': f'MGR-{random.randint(1, 20):02d}'
            })
            record_id += 1
    
    # Add exactly 4 invalid records (1 of each type as per Context.md)
    
    # 1. Missing location_id
    records.append({
        'incident_id': 'BRS-000097',
        'date': '2024-01-15',
        'location_id': '',  # INVALID: empty
        'category': 'CUSTOMER_COMPLAINT',
        'description': 'Missing location id incident',
        'status': 'OPEN',
        'customer_id': 'CLI-123456',
        'satisfaction_score': '',
        'reporter_id': 'MGR-01'
    })
    
    # 2. Invalid category
    records.append({
        'incident_id': 'BRS-000098',
        'date': '2024-01-16',
        'location_id': 'COL-05',
        'category': 'INVALID_CAT',  # INVALID: not in allowed list
        'description': 'Invalid category incident',
        'status': 'OPEN',
        'customer_id': 'CLI-654321',
        'satisfaction_score': '',
        'reporter_id': 'MGR-02'
    })
    
    # 3. Empty/short description
    records.append({
        'incident_id': 'BRS-000099',
        'date': '2024-01-17',
        'location_id': 'COL-07',
        'category': 'EQUIPMENT',
        'description': 'Bad',  # INVALID: < 5 chars
        'status': 'OPEN',
        'customer_id': 'CLI-789456',
        'satisfaction_score': '',
        'reporter_id': 'MGR-03'
    })
    
    # 4. CLOSED without satisfaction_score
    records.append({
        'incident_id': 'BRS-000100',
        'date': '2024-01-18',
        'location_id': 'FLA-02',
        'category': 'FOOD_QUALITY',
        'description': 'Closed incident without score',
        'status': 'CLOSED',
        'customer_id': 'CLI-321654',
        'satisfaction_score': '',  # INVALID: CLOSED but no score
        'reporter_id': 'MGR-04'
    })
    
    return records


def write_csv(records, output_path):
    """Write records to CSV file."""
    fieldnames = [
        'incident_id', 'date', 'location_id', 'category', 'description',
        'status', 'customer_id', 'satisfaction_score', 'reporter_id'
    ]
    
    try:
        with open(output_path, 'w', newline='', encoding='utf-8') as f:
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(records)
        
        total = len(records)
        valid = total - 4  # Last 4 are invalid
        file_size = os.path.getsize(output_path) / 1024
        
        print(f"✅ Test CSV generated: {output_path}")
        print(f"   📊 {total} records ({valid} valid + 4 invalid)")
        print(f"   📁 Size: {file_size:.1f} KB")
    except Exception as e:
        print(f"❌ Error writing CSV: {e}")
        exit(1)


if __name__ == '__main__':
    import sys
    import os
    
    output_path = sys.argv[1] if len(sys.argv) > 1 else './incidents-brasaland.csv'
    
    records = generate_records()
    write_csv(records, output_path)

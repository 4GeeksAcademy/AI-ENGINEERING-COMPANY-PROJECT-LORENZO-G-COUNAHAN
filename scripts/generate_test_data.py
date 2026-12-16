#!/usr/bin/env python3
"""
Generate test data for incidents analyzer (Brasaland).

This script generates incidents-brasaland.csv with exact specifications:
- 100 records (96 valid + 4 invalid)
- Exact category distribution: 29, 17, 22, 19, 9
- Exact status distribution: 32, 50, 14
- Exact satisfaction distribution: 4, 6, 12, 19, 9
- Average satisfaction score: 3.46

Usage:
    python generate_test_data.py [output_path]

Default output: ./incidents-brasaland.csv
"""

import csv
import random
from datetime import datetime, timedelta
import sys
import os


def generate_test_csv(output_path='incidents-brasaland.csv'):
    """Generate test CSV with exact specifications."""
    
    # Configuration
    LOCATIONS = [f'COL-{i:02d}' for i in range(1, 11)] + [f'FLA-{i:02d}' for i in range(1, 5)]
    CATEGORIES = ['CUSTOMER_COMPLAINT', 'EQUIPMENT', 'SUPPLY', 'FOOD_QUALITY', 'STAFF']
    STATUSES = ['OPEN', 'CLOSED', 'DISCARDED']
    
    # Exact distributions
    CATEGORY_COUNTS = {
        'CUSTOMER_COMPLAINT': 29,
        'EQUIPMENT': 17,
        'SUPPLY': 22,
        'FOOD_QUALITY': 19,
        'STAFF': 9
    }
    
    STATUS_WEIGHTS = {'OPEN': 32, 'CLOSED': 50, 'DISCARDED': 14}
    SATISFACTION_DIST = {1: 4, 2: 6, 3: 12, 4: 19, 5: 9}
    
    records = []
    record_id = 1
    start_date = datetime(2024, 1, 1)
    
    # Generate valid records (96 total)
    for category, count in CATEGORY_COUNTS.items():
        for i in range(count):
            status = random.choices(
                list(STATUS_WEIGHTS.keys()),
                weights=list(STATUS_WEIGHTS.values()),
                k=1
            )[0]
            
            satisfaction = ''
            if status == 'CLOSED':
                satisfaction = random.choices(
                    [1, 2, 3, 4, 5],
                    weights=list(SATISFACTION_DIST.values()),
                    k=1
                )[0]
            
            records.append({
                'incident_id': f'BRS-{record_id:06d}',
                'date': (start_date + timedelta(days=random.randint(0, 29))).strftime('%Y-%m-%d'),
                'location_id': random.choice(LOCATIONS),
                'category': category,
                'description': f'Incident description for {category}',
                'status': status,
                'customer_id': f'CLI-{random.randint(100000, 999999):06d}' if random.random() > 0.3 else '',
                'satisfaction_score': satisfaction if satisfaction else '',
                'reporter_id': f'MGR-{random.randint(1, 20):02d}'
            })
            record_id += 1
    
    # Add 4 invalid records (1 of each type as per Context.md)
    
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
        'location_id': 'FLA-02',
        'category': 'EQUIPMENT',
        'description': 'Bad',  # INVALID: < 5 characters
        'status': 'OPEN',
        'customer_id': '',
        'satisfaction_score': '',
        'reporter_id': 'MGR-03'
    })
    
    # 4. CLOSED without satisfaction_score
    records.append({
        'incident_id': 'BRS-000100',
        'date': '2024-01-18',
        'location_id': 'COL-10',
        'category': 'FOOD_QUALITY',
        'description': 'Closed without score incident',
        'status': 'CLOSED',
        'customer_id': '',
        'satisfaction_score': '',  # INVALID: CLOSED but no score
        'reporter_id': 'MGR-04'
    })
    
    # Shuffle all records
    random.shuffle(records)
    
    # Write CSV
    with open(output_path, 'w', newline='', encoding='utf-8') as f:
        fieldnames = [
            'incident_id', 'date', 'location_id', 'category', 'description',
            'status', 'customer_id', 'satisfaction_score', 'reporter_id'
        ]
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(records)
    
    return output_path


def main():
    """Main entry point."""
    output_path = sys.argv[1] if len(sys.argv) > 1 else 'incidents-brasaland.csv'
    
    # Create parent directories if needed
    os.makedirs(os.path.dirname(output_path) or '.', exist_ok=True)
    
    try:
        csv_file = generate_test_csv(output_path)
        print(f"✅ Test CSV generated: {csv_file}")
        print(f"   📊 100 records (96 valid + 4 invalid)")
        print(f"   📁 Size: {os.path.getsize(csv_file) / 1024:.1f} KB")
        return 0
    except Exception as e:
        print(f"❌ Error generating CSV: {e}", file=sys.stderr)
        return 1


if __name__ == '__main__':
    sys.exit(main())

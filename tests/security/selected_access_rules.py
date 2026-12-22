"""Regression checks against the live Data API; invalid requests never create rows.
Run: python3 tests/security/selected_access_rules.py
Uses the project's publishable key only. Never prints credentials or private rows.
"""
import json
import re
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError

config = dict(re.findall(r'^([A-Z_]+)=["\']?([^"\'\n]+)', Path('.env').read_text(), re.M))
base = config['VITE_SUPABASE_URL'] + '/rest/v1/'
headers = {'apikey': config['VITE_SUPABASE_PUBLISHABLE_KEY'], 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0'}

def request(table, payload=None):
    req = Request(base + table, data=json.dumps(payload).encode() if payload is not None else None, headers=headers)
    try:
        with urlopen(req) as response:
            return response.status, json.loads(response.read() or b'null')
    except HTTPError as error:
        return error.code, json.loads(error.read())

valid = dict(name='Security regression', email='security-regression@example.invalid', service='vocal', style_notes='Practice request')
invalid = [
    ('blank name', {'name': '   '}),
    ('oversized name', {'name': 'a' * 101}),
    ('invalid email', {'email': 'not-an-email'}),
    ('unknown service', {'service': 'unauthorized-service'}),
    ('blank goals', {'style_notes': '   '}),
    ('oversized goals', {'style_notes': 'a' * 2001}),
    ('oversized contact', {'instagram_handle': 'a' * 101}),
    ('oversized occasion', {'occasion': 'a' * 501}),
]
for label, change in invalid:
    status, body = request('style_submissions', valid | change)
    assert status in (401, 403) and body.get('code') == '42501', (label, status)
    print('PASS: rejected ' + label)
for table in ['site_content', 'style_submissions']:
    status, body = request(table + '?select=id')
    assert (status == 200 and body == []) or status in (401, 403), (table, status)
    print('PASS: anonymous callers cannot read ' + table)

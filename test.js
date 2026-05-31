const { parseTOML, toJSON, fromJSON, getValue, setValue, mergeTOML, formatTOML } = require('./index');

console.log('Running tests...\n');

const sampleTOML = `
[database]
host = "localhost"
port = 5432
username = "admin"

[server]
host = "0.0.0.0"
port = 8080
debug = true

[[workers]]
name = "worker1"
threads = 4

[[workers]]
name = "worker2"
threads = 8
`;

// Test 1: Parse TOML
try {
  const parsed = parseTOML(sampleTOML);
  console.log('Test 1 - Parse TOML:', parsed.database ? '✓ PASS' : '✗ FAIL');
} catch (error) {
  console.log('Test 1 - Parse TOML: ✗ FAIL -', error.message);
}

// Test 2: TOML to JSON
try {
  const json = toJSON(sampleTOML);
  const obj = JSON.parse(json);
  console.log('Test 2 - TOML to JSON:', obj.database ? '✓ PASS' : '✗ FAIL');
} catch (error) {
  console.log('Test 2 - TOML to JSON: ✗ FAIL -', error.message);
}

// Test 3: JSON to TOML
try {
  const jsonStr = '{"test": {"key": "value"}}';
  const toml = fromJSON(jsonStr);
  console.log('Test 3 - JSON to TOML:', toml.includes('test') ? '✓ PASS' : '✗ FAIL');
} catch (error) {
  console.log('Test 3 - JSON to TOML: ✗ FAIL -', error.message);
}

// Test 4: Get value
try {
  const value = getValue(sampleTOML, 'database.host');
  console.log('Test 4 - Get value:', value === 'localhost' ? '✓ PASS' : '✗ FAIL');
} catch (error) {
  console.log('Test 4 - Get value: ✗ FAIL -', error.message);
}

// Test 5: Set value
try {
  const updated = setValue(sampleTOML, 'database.port', '3306');
  const newValue = getValue(updated, 'database.port');
  console.log('Test 5 - Set value:', newValue == 3306 ? '✓ PASS' : '✗ FAIL');
} catch (error) {
  console.log('Test 5 - Set value: ✗ FAIL -', error.message);
}

// Test 6: Merge TOML
try {
  const toml1 = '[section1]\nkey1 = "value1"';
  const toml2 = '[section2]\nkey2 = "value2"';
  const merged = mergeTOML(toml1, toml2);
  console.log('Test 6 - Merge TOML:', merged.includes('section1') && merged.includes('section2') ? '✓ PASS' : '✗ FAIL');
} catch (error) {
  console.log('Test 6 - Merge TOML: ✗ FAIL -', error.message);
}

// Test 7: Format TOML
try {
  const formatted = formatTOML(sampleTOML);
  console.log('Test 7 - Format TOML:', formatted.length > 0 ? '✓ PASS' : '✗ FAIL');
} catch (error) {
  console.log('Test 7 - Format TOML: ✗ FAIL -', error.message);
}

console.log('\nAll tests completed!');

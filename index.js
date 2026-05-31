const TOML = require('@iarna/toml');

/**
 * Parse TOML string to JavaScript object
 * @param {string} tomlString - TOML content as string
 * @returns {Object} - Parsed JavaScript object
 */
function parseTOML(tomlString) {
  return TOML.parse(tomlString);
}

/**
 * Convert TOML to JSON string
 * @param {string} tomlString - TOML content as string
 * @returns {string} - JSON string
 */
function toJSON(tomlString) {
  const obj = TOML.parse(tomlString);
  return JSON.stringify(obj, null, 2);
}

/**
 * Convert JSON to TOML string
 * @param {string} jsonString - JSON content as string
 * @returns {string} - TOML string
 */
function fromJSON(jsonString) {
  const obj = JSON.parse(jsonString);
  return TOML.stringify(obj);
}

/**
 * Get value from TOML by dot notation key
 * @param {string} tomlString - TOML content as string
 * @param {string} key - Dot notation key (e.g., 'database.host')
 * @returns {*} - Value at the key path
 */
function getValue(tomlString, key) {
  const obj = TOML.parse(tomlString);
  const keys = key.split('.');
  let value = obj;
  
  for (const k of keys) {
    if (value === undefined || value === null) {
      return undefined;
    }
    value = value[k];
  }
  
  return value;
}

/**
 * Set value in TOML by dot notation key
 * @param {string} tomlString - TOML content as string
 * @param {string} key - Dot notation key (e.g., 'database.host')
 * @param {*} value - Value to set
 * @returns {string} - Updated TOML string
 */
function setValue(tomlString, key, value) {
  const obj = TOML.parse(tomlString);
  const keys = key.split('.');
  let current = obj;
  
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    if (!current[k] || typeof current[k] !== 'object') {
      current[k] = {};
    }
    current = current[k];
  }
  
  const lastKey = keys[keys.length - 1];
  // Try to parse value as JSON, otherwise use as string
  try {
    current[lastKey] = JSON.parse(value);
  } catch {
    current[lastKey] = value;
  }
  
  return TOML.stringify(obj);
}

/**
 * Merge two TOML strings
 * @param {string} toml1 - First TOML content
 * @param {string} toml2 - Second TOML content (overrides first)
 * @returns {string} - Merged TOML string
 */
function mergeTOML(toml1, toml2) {
  const obj1 = TOML.parse(toml1);
  const obj2 = TOML.parse(toml2);
  const merged = { ...obj1, ...obj2 };
  return TOML.stringify(merged);
}

/**
 * Format TOML string (parse and stringify for consistent formatting)
 * @param {string} tomlString - TOML content as string
 * @returns {string} - Formatted TOML string
 */
function formatTOML(tomlString) {
  const obj = TOML.parse(tomlString);
  return TOML.stringify(obj);
}

module.exports = {
  parseTOML,
  toJSON,
  fromJSON,
  getValue,
  setValue,
  mergeTOML,
  formatTOML
};

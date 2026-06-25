import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Load test data from JSON file
 */
export function loadTestData(dataType) {
  const filePath = path.join(__dirname, '../fixtures/testdata.json');
  const rawData = fs.readFileSync(filePath);
  const testData = JSON.parse(rawData);
  return testData[dataType] || [];
}

/**
 * Get specific test case by index
 */
export function getTestCase(dataType, index) {
  const data = loadTestData(dataType);
  return data[index] || null;
}

/**
 * Get all test cases of a type
 */
export function getAllTestCases(dataType) {
  return loadTestData(dataType);
}

/**
 * Generate test cases with descriptions
 */
export function generateTestCases(dataType) {
  const data = loadTestData(dataType);
  return data.map((testCase, index) => ({
    ...testCase,
    id: `${dataType}_${index}`,
    name: testCase.description || `Test case ${index + 1}`
  }));
}

/**
 * Generate random test data
 */
export function generateRandomData() {
  return {
    username: `user_${Math.random().toString(36).substring(7)}`,
    email: `test_${Date.now()}@example.com`,
    password: `Pass${Math.random().toString(36).substring(2).toUpperCase()}123!`,
    fullName: `Test User ${Math.floor(Math.random() * 1000)}`
  };
}

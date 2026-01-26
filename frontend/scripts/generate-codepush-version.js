#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Generate codepush version with incremental build number only
function generateCodepushVersion() {
  const now = new Date();
  const versionFilePath = path.join(__dirname, '..', 'src', 'version.json');
  
  // Read existing version to increment build number
  let currentBuildNumber = 0;
  
  try {
    if (fs.existsSync(versionFilePath)) {
      const existingVersion = JSON.parse(fs.readFileSync(versionFilePath, 'utf8'));
      if (existingVersion.buildNumber) {
        currentBuildNumber = existingVersion.buildNumber;
      }
    }
  } catch (error) {
    console.log('Could not read existing version, starting from build 1');
  }
  
  const newBuildNumber = currentBuildNumber + 1;
  
  return {
    buildNumber: newBuildNumber,
    timestamp: now.toISOString(),
    date: now.toLocaleDateString(),
    time: now.toLocaleTimeString()
  };
}

// Write version info to a JSON file
function writeVersionInfo() {
  const versionInfo = generateCodepushVersion();
  const versionFilePath = path.join(__dirname, '..', 'src', 'version.json');
  
  // Ensure the directory exists
  const dir = path.dirname(versionFilePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  fs.writeFileSync(versionFilePath, JSON.stringify(versionInfo, null, 2));
  
  console.log(`Generated build number: ${versionInfo.buildNumber}`);
  console.log(`Timestamp: ${versionInfo.timestamp}`);
  
  return versionInfo;
}

// If this script is run directly
if (require.main === module) {
  writeVersionInfo();
}

module.exports = { generateCodepushVersion, writeVersionInfo };

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { performance } = require('node:perf_hooks');

const root = __dirname;
const sourceDir = path.join(root, 'sample_data');
const backupDir = path.join(root, 'backup');
const restoreDir = path.join(root, 'restored');
const tamperDir = path.join(root, 'tamper_test');
const resultsDir = path.join(root, 'results');
const files = fs.readdirSync(sourceDir).filter((name) => name.toLowerCase().endsWith('.csv')).sort();
if (files.length < 3) throw new Error('Expected at least three synthetic CSV sample files.');

for (const dir of [backupDir, restoreDir, tamperDir, resultsDir]) {
  fs.mkdirSync(dir, { recursive: true });
  for (const entry of fs.readdirSync(dir)) {
    fs.rmSync(path.join(dir, entry), { recursive: true, force: true });
  }
}

const incidentTime = new Date();
const snapshotTime = new Date(incidentTime.getTime() - 30 * 60 * 1000);
const timerStart = performance.now();
const hashFile = (filePath) => crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex').toUpperCase();

// Back up synthetic inputs; never alter the source files.
for (const name of files) fs.copyFileSync(path.join(sourceDir, name), path.join(backupDir, name));
fs.writeFileSync(
  path.join(backupDir, 'SNAPSHOT_METADATA.txt'),
  `Synthetic snapshot UTC: ${snapshotTime.toISOString()}\nScenario only: snapshot is defined as 30 minutes before simulated incident.\n`,
  'utf8'
);

// Restore into a new location, not over the source or backup.
for (const name of fs.readdirSync(backupDir)) fs.copyFileSync(path.join(backupDir, name), path.join(restoreDir, name));

const comparisons = files.map((name) => {
  const before = hashFile(path.join(sourceDir, name));
  const after = hashFile(path.join(restoreDir, name));
  return { test: 'Restore integrity', fileName: name, hashBefore: before, hashAfter: after, result: before === after ? 'MATCH' : 'MISMATCH' };
});

// Mutate a disposable copy only, then check that its digest differs.
const tamperPath = path.join(tamperDir, 'orders_tamper_test.csv');
fs.copyFileSync(path.join(backupDir, 'orders.csv'), tamperPath);
fs.appendFileSync(tamperPath, '\nTAMPER_TEST,DELIBERATE_CHANGE\n', 'utf8');
const tamperBefore = hashFile(path.join(sourceDir, 'orders.csv'));
const tamperAfter = hashFile(tamperPath);
const tamperResult = tamperBefore !== tamperAfter ? 'DETECTED' : 'NOT DETECTED';
comparisons.push({ test: 'Tamper detection', fileName: 'orders_tamper_test.csv', hashBefore: tamperBefore, hashAfter: tamperAfter, result: tamperResult });

const elapsedSeconds = Number(((performance.now() - timerStart) / 1000).toFixed(3));
const dataAgeMinutes = Number(((incidentTime.getTime() - snapshotTime.getTime()) / 60000).toFixed(2));
const rtoResult = elapsedSeconds <= 4 * 60 * 60 ? 'WITHIN_TARGET (4h illustrative)' : 'OVER_TARGET (4h illustrative)';
const rpoResult = dataAgeMinutes <= 60 ? 'WITHIN_TARGET (1h scenario)' : 'OVER_TARGET (1h scenario)';
const runStarted = incidentTime.toISOString();
const csvEscape = (value) => `"${String(value).replaceAll('"', '""')}"`;
const headers = ['RunStartedUtc', 'IncidentTimeUtc', 'SyntheticSnapshotTimeUtc', 'SyntheticDataAgeMinutes', 'MeasuredRestoreElapsedSeconds', 'RTOResult', 'RPOResult', 'Test', 'FileName', 'HashBefore', 'HashAfter', 'Result'];
const csvLines = [headers.join(',')];
for (const row of comparisons) {
  const values = [runStarted, runStarted, snapshotTime.toISOString(), dataAgeMinutes, elapsedSeconds, rtoResult, rpoResult, row.test, row.fileName, row.hashBefore, row.hashAfter, row.result];
  csvLines.push(values.map(csvEscape).join(','));
}
fs.writeFileSync(path.join(resultsDir, 'restore_results.csv'), `${csvLines.join('\r\n')}\r\n`, 'utf8');

const logLines = [
  'NileCart sample backup/restore exercise — synthetic data only',
  `Run started UTC: ${runStarted}`,
  `Synthetic snapshot UTC: ${snapshotTime.toISOString()}`,
  `Scenario data age: ${dataAgeMinutes} minutes (scenario metadata; not production evidence)`,
  `Measured restore/check elapsed: ${elapsedSeconds} seconds`,
  `RTO result: ${rtoResult}`,
  `RPO result: ${rpoResult}`,
  `Per-file integrity: ${comparisons.filter((x) => x.test === 'Restore integrity').map((x) => `${x.fileName}=${x.result}`).join('; ')}`,
  `Tamper detection: ${tamperResult}`,
  'Scope: local file-copy exercise; no production systems, customer data, or live services.'
];
fs.writeFileSync(path.join(resultsDir, 'restore_run.log'), `${logLines.join('\r\n')}\r\n`, 'utf8');
console.log(logLines.join('\n'));

if (comparisons.some((row) => row.test === 'Restore integrity' && row.result !== 'MATCH') || tamperResult !== 'DETECTED') process.exitCode = 2;

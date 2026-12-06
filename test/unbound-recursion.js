var test = require('tape');
var expand = require('..');
var performance = require('perf_hooks').performance;


// https://github.com/juliangruber/brace-expansion/security/advisories/GHSA-3jxr-9vmj-r5cp
test('unbound recursion', function(t) {
  // A run of non-expanding `{}` groups used to expand `post` once per group,
  // doubling the work on every group. This 30-group, 90 byte input blocked
  // for minutes.
  var str =
    'a{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}';
  var startTime = performance.now();
  var expanded = expand(str);
  var endTime = performance.now();
  var timeTaken = endTime - startTime;
  t.deepEqual(expanded, [str], 'does not expand');
  t.ok(
    timeTaken < 1000,
    'Expected time (' + timeTaken + 'ms) to be less than 1000ms'
  );
  t.end();
});

test('unbound recursion does not exhaust the call stack', function(t) {
  // Every non-expanding `{}` group followed by `,...}` restarts expansion on
  // a rewritten string. Doing that by recursion grew the call stack once per
  // group, so a long enough run overflowed it.
  var n = 5000;
  var parts = [];
  for (var i = 0; i < n; i++) parts.push('{}');
  var str = parts.join(',');
  var startTime = performance.now();
  var expanded = expand(str);
  var endTime = performance.now();
  var duration = endTime - startTime;
  t.deepEqual(expanded, [str], 'does not expand');
  t.ok(
    duration < 5000,
    'expected expansion to be less than 5000ms: ' + duration + 'ms'
  );
  t.end();
});

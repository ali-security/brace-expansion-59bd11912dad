var test = require('tape')
var expand = require('..')
var performance = require('perf_hooks').performance

test('redos', function (t) {
  var str = '{a}' + ','.repeat(100000) + '\u0000'
  var startTime = performance.now()
  expand(str)
  var endTime = performance.now()
  var timeTaken = endTime - startTime
  t.ok(timeTaken < 1000, 'Expected time (' + timeTaken + 'ms) to be less than 1000ms')
  t.end()
})

/* z144 · Python 改错 84 -> 1000：按原模板生成 916 道变式，题目参数由原 gen(r) 重新抽样。 */
(function (T) {
  if (!T || !T.basic || !T.intermediate || !T.hard) return;
  var targets = { basic: 334, intermediate: 333, hard: 333 };
  Object.keys(targets).forEach(function (tier) {
    var list = T[tier];
    var need = targets[tier] - list.length;
    for (var k = 1; k <= need; k++) {
      (function (src, n) {
        list.push({
          id: 'z144-py-' + tier + '-' + n,
          group: src.group,
          topic: src.topic,
          summary: src.summary,
          gen: function (r) {
            var task = src.gen(r);
            task.title = task.title + ' · 变式 ' + n;
            return task;
          }
        });
      })(list[(k - 1) % 28], k);
    }
  });
})(window.PY_TEMPLATES);

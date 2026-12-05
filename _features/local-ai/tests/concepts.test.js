import test from 'node:test';
import assert from 'node:assert/strict';
import { canonicalJavaConcept } from '../src/concepts.js';

test('双亲委派 answers in the correct child-to-parent direction', () => {
  for (const q of ['什么是双亲委派机制？', '双亲委派是什么', '类加载器的双亲委派', '父委派怎么理解']) {
    const text = canonicalJavaConcept(q);
    assert.match(text, /先委派给父加载器/);
    assert.match(text, /父加载器无法完成后/);
    assert.match(text, /AppClassLoader → PlatformClassLoader/);
    assert.doesNotMatch(text, /首先会由应用类加载器加载/);
  }
});

test('== vs equals keeps primitive/reference and override distinctions', () => {
  const text = canonicalJavaConcept('Java 里 == 和 equals 有什么区别？');
  assert.match(text, /基本类型比较值/);
  assert.match(text, /默认实现等价于 ==/);
  assert.match(text, /String、Integer 等重写了 equals/);
});

test('ArrayList vs LinkedList does not call ArrayList insertion generally fast', () => {
  const text = canonicalJavaConcept('ArrayList 和 LinkedList 有什么区别？');
  assert.match(text, /随机访问 O\(1\)/);
  assert.match(text, /按索引查找要遍历，O\(n\)/);
  assert.match(text, /日常列表优先 ArrayList/);
  assert.doesNotMatch(text, /ArrayList.*插入.*较快/);
});

test('code/debug requests bypass concept fast answers', () => {
  assert.equal(canonicalJavaConcept('写个双亲委派的代码例子'), '');
  assert.equal(canonicalJavaConcept('ArrayList 报错怎么调试'), '');
});

test('unrelated questions return empty so the normal router still runs', () => {
  assert.equal(canonicalJavaConcept('第 8 课讲什么'), '');
  assert.equal(canonicalJavaConcept('多态是什么'), '');
});

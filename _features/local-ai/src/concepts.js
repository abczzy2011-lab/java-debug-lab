// src/concepts.js — deterministic answers for the Java concepts beginners most
// often get wrong from a small model. Keep these short, directional, and precise:
// a reversed parent-delegation description is worse than "我不知道".

function normalizeText(value = '') {
  return String(value).toLowerCase().replace(/\s+/g, '');
}

const PARENT_DELEGATION = `双亲委派：类加载器收到加载请求，先委派给父加载器；父加载器无法完成后，才由当前加载器自己加载。顺序是 AppClassLoader → PlatformClassLoader（Java 8 为 ExtensionClassLoader）→ BootstrapClassLoader，逐级向上，不是反过来。这样核心类始终由启动加载器加载，能防止核心类库被篡改，也避免同一个类被重复加载。`;

const EQUALS = `== 对基本类型比较值，对引用类型比较是否指向同一个对象；equals 是 Object 的方法，默认实现等价于 ==，类可以重写它来比较内容。String、Integer 等重写了 equals，所以通常比较内容；但 Integer 在缓存范围内用 == 也可能为 true。比较对象内容用 equals，比较是否为同一对象用 ==。`;

const LIST_COMPARISON = `ArrayList 底层是动态数组：按索引随机访问 O(1)，尾部追加均摊 O(1)，中间插入/删除要移动元素，最坏 O(n)，扩容还会拷贝数组。LinkedList 底层是双向链表：已经拿到节点时插入/删除 O(1)，但按索引查找要遍历，O(n)，每个节点还有额外指针开销。日常列表优先 ArrayList；只有频繁在已知节点位置增删时，才考虑 LinkedList。`;

export function canonicalJavaConcept(question = '') {
  const n = normalizeText(question);
  if (!n) return '';
  // 用户明确要代码/报错排查时，交给模型或站内课程，不拿定义速答敷衍。
  if (/代码|例子|示例|demo|实现|怎么写|报错|调试/.test(n)) return '';

  if (n.includes('双亲委派') || n.includes('父委派')
    || (n.includes('类加载') && (n.includes('双亲') || n.includes('委派')))) {
    return PARENT_DELEGATION;
  }

  if (n.includes('==') && n.includes('equals')) return EQUALS;

  const hasArrayList = /arraylist|数组列表/.test(n);
  const hasLinkedList = /linkedlist|链表/.test(n);
  if (hasArrayList && hasLinkedList) return LIST_COMPARISON;

  return '';
}

/* Shared draft merge · line diff3 with character-level fallback
 * Used by the 2V2 co-op editor to combine two writers without dropping edits.
 *
 * Two layers:
 *   1. line-level diff3 (default)
 *   2. if a conflicting block is line-for-line aligned, retry inside each line
 *      at character level, so two people editing different parts of one line
 *      merge automatically instead of raising a conflict.
 *
 * `segments()` exposes the whole merge as an ordered list so the UI can let
 * players resolve each conflicting block independently.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TeamDraftMerge = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function normalize(value) {
    return String(value == null ? '' : value).replace(/\r\n?/g, '\n');
  }
  function split(value) {
    return normalize(value).split('\n');
  }
  function sameList(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
  function eqStrict(a, b) { return a === b; }
  function commonPrefix(a, b) {
    let n = 0;
    while (n < a.length && n < b.length && a[n] === b[n]) n++;
    return n;
  }
  function commonSuffix(a, b, prefix) {
    let n = 0;
    while (n < a.length - prefix && n < b.length - prefix &&
      a[a.length - 1 - n] === b[b.length - 1 - n]) n++;
    return n;
  }

  /* LCS-backed hunks. Each hunk replaces base[start:end] with tokens. */
  function diffTokens(base, changed, eq) {
    const n = base.length, m = changed.length;
    if (!n && !m) return [];
    if (!n) return [{ start: 0, end: 0, lines: changed.slice() }];
    if (!m) return [{ start: 0, end: n, lines: [] }];

    /* Defensive cap: real editor drafts are small; avoid huge matrices. */
    if (n * m > 4000000) {
      let prefix = 0;
      while (prefix < n && prefix < m && eq(base[prefix], changed[prefix])) prefix++;
      let suffix = 0;
      while (suffix < n - prefix && suffix < m - prefix &&
        eq(base[n - 1 - suffix], changed[m - 1 - suffix])) suffix++;
      return [{
        start: prefix,
        end: n - suffix,
        lines: changed.slice(prefix, m - suffix),
      }];
    }

    const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
    for (let i = n - 1; i >= 0; i--) {
      const row = dp[i], next = dp[i + 1];
      for (let j = m - 1; j >= 0; j--) {
        row[j] = eq(base[i], changed[j]) ? next[j + 1] + 1 : Math.max(next[j], row[j + 1]);
      }
    }

    const hunks = [];
    let i = 0, j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && eq(base[i], changed[j])) { i++; j++; continue; }
      const startI = i, startJ = j;
      while (i < n || j < m) {
        if (i < n && j < m && eq(base[i], changed[j])) break;
        if (j >= m || (i < n && dp[i + 1][j] >= dp[i][j + 1])) i++;
        else j++;
      }
      if (startI !== i || startJ !== j) {
        hunks.push({ start: startI, end: i, lines: changed.slice(startJ, j) });
      }
    }
    return hunks;
  }

  function diffHunks(base, changed) {
    return diffTokens(base, changed, eqStrict);
  }

  function overlaps(a, b) {
    if (a.start === a.end && b.start === b.end) return a.start === b.start;
    if (a.start === a.end) return a.start > b.start && a.start < b.end;
    if (b.start === b.end) return b.start > a.start && b.start < a.end;
    return a.start < b.end && b.start < a.end;
  }

  function applyHunks(base, hunks, start, end) {
    const sorted = hunks.slice().sort((a, b) => a.start - b.start || a.end - b.end);
    const out = [];
    let pos = start;
    for (const hunk of sorted) {
      const hStart = Math.max(pos, hunk.start);
      if (hStart > pos) out.push(...base.slice(pos, hStart));
      out.push(...hunk.lines);
      pos = Math.max(pos, hunk.end);
    }
    if (pos < end) out.push(...base.slice(pos, end));
    return out;
  }

  /* ---------------- character-level merge ---------------- */

  function mergeChars(baseLine, ourLine, theirLine) {
    const base = [...String(baseLine)];
    const ours = [...String(ourLine)];
    const theirs = [...String(theirLine)];
    if (sameList(ours, theirs)) return { ok: true, code: ours.join('') };
    if (sameList(ours, base)) return { ok: true, code: theirs.join('') };
    if (sameList(theirs, base)) return { ok: true, code: ours.join('') };
    const built = buildSegments(base, ours, theirs, eqStrict, null);
    if (built.conflicts) return { ok: false };
    return { ok: true, code: compose(built.segments, []).join('') };
  }

  /* Only line-for-line aligned blocks can be retried inside each line:
   * both sides kept the same number of lines, and the base block matches. */
  function inlineLines(baseLines, ourLines, theirLines) {
    if (ourLines.length !== theirLines.length) return null;
    if (baseLines.length !== ourLines.length) return null;
    const out = [];
    for (let i = 0; i < ourLines.length; i++) {
      const merged = mergeChars(baseLines[i], ourLines[i], theirLines[i]);
      if (!merged.ok) return null;
      out.push(merged.code);
    }
    return out;
  }

  /* ---------------- segment walker ---------------- */

  /**
   * Build an ordered, gap-free segment list covering the whole base.
   * Segment: {type, start, end, base:string[], out:string[], theirs:string[]|null}
   * type: same | ours | theirs | auto | conflict
   */
  function buildSegments(base, ours, theirs, eq, inline) {
    if (sameList(ours, theirs)) {
      return { segments: [{ type: 'auto', start: 0, end: base.length, base: base.slice(), out: ours.slice(), theirs: null }], conflicts: 0 };
    }
    if (sameList(ours, base)) {
      return { segments: [{ type: 'theirs', start: 0, end: base.length, base: base.slice(), out: theirs.slice(), theirs: null }], conflicts: 0 };
    }
    if (sameList(theirs, base)) {
      return { segments: [{ type: 'ours', start: 0, end: base.length, base: base.slice(), out: ours.slice(), theirs: null }], conflicts: 0 };
    }

    /* Coarse fallback for very large drafts: one whole-file block. */
    if (base.length * Math.max(ours.length, theirs.length) > 4000000) {
      return {
        segments: [{ type: 'conflict', start: 0, end: base.length, base: base.slice(), out: ours.slice(), theirs: theirs.slice() }],
        conflicts: 1,
      };
    }

    const a = diffTokens(base, ours, eq);
    const b = diffTokens(base, theirs, eq);
    const segments = [];
    let pos = 0, ia = 0, ib = 0;

    function pushSame(until) {
      if (until <= pos) return;
      segments.push({ type: 'same', start: pos, end: until, base: base.slice(pos, until), out: base.slice(pos, until), theirs: null });
      pos = until;
    }
    function push(type, start, end, out, theirLines) {
      /* Defensive: after the ordering fix below start never trails pos. */
      if (start < pos) start = pos;
      if (end < start) end = start;
      pushSame(start);
      segments.push({ type: type, start: start, end: end, base: base.slice(start, end), out: out.slice(), theirs: theirLines ? theirLines.slice() : null });
      pos = end;
    }

    while (ia < a.length || ib < b.length) {
      const ha = ia < a.length ? a[ia] : null;
      const hb = ib < b.length ? b[ib] : null;

      /* Pick the hunk that starts first; on a tie the shorter span (an
       * insertion) goes first so both writers walk in the same order. */
      let firstA;
      if (!hb) firstA = true;
      else if (!ha) firstA = false;
      else if (ha.start !== hb.start) firstA = ha.start < hb.start;
      else if (ha.end !== hb.end) firstA = ha.end < hb.end;
      else firstA = true;

      const first = firstA ? ha : hb;
      const other = firstA ? hb : ha;

      if (other && overlaps(first, other)) {
        /* Collect a transitive cluster of overlapping hunks from both sides. */
        const clusterA = firstA ? [first] : [other];
        const clusterB = firstA ? [other] : [first];
        ia++; ib++;
        let clusterStart = Math.min(first.start, other.start);
        let clusterEnd = Math.max(first.end, other.end);
        let changed = true;
        while (changed) {
          changed = false;
          while (ia < a.length) {
            const h = a[ia];
            const hit = clusterA.concat(clusterB).some(x => overlaps(h, x));
            if (!hit) break;
            clusterA.push(h); ia++;
            clusterStart = Math.min(clusterStart, h.start);
            clusterEnd = Math.max(clusterEnd, h.end);
            changed = true;
          }
          while (ib < b.length) {
            const h = b[ib];
            const hit = clusterA.concat(clusterB).some(x => overlaps(h, x));
            if (!hit) break;
            clusterB.push(h); ib++;
            clusterStart = Math.min(clusterStart, h.start);
            clusterEnd = Math.max(clusterEnd, h.end);
            changed = true;
          }
        }

        const mergedA = applyHunks(base, clusterA, clusterStart, clusterEnd);
        const mergedB = applyHunks(base, clusterB, clusterStart, clusterEnd);
        if (sameList(mergedA, mergedB)) {
          push('auto', clusterStart, clusterEnd, mergedA, null);
          continue;
        }
        if (inline) {
          const inlined = inline(base.slice(clusterStart, clusterEnd), mergedA, mergedB);
          if (inlined) {
            push('auto', clusterStart, clusterEnd, inlined, null);
            continue;
          }
        }
        push('conflict', clusterStart, clusterEnd, mergedA, mergedB);
        continue;
      }

      if (firstA) {
        push('ours', first.start, first.end, first.lines, null);
        ia++;
      } else {
        push('theirs', first.start, first.end, first.lines, null);
        ib++;
      }
    }

    pushSame(base.length);
    return { segments: segments, conflicts: segments.filter(s => s.type === 'conflict').length };
  }

  function compose(segments, picks) {
    const out = [];
    let conflictIndex = 0;
    for (const segment of segments || []) {
      if (segment.type === 'conflict') {
        const pick = picks && picks[conflictIndex] ? 1 : 0;
        const chosen = pick
          ? (segment.theirs || (segment.theirsText != null ? split(segment.theirsText) : []))
          : (segment.out || (segment.oursText != null ? split(segment.oursText) : []));
        out.push(...chosen);
        conflictIndex++;
      } else {
        out.push(...(segment.out || split(segment.oursText)));
      }
    }
    return out;
  }

  /**
   * Merge two drafts against their common base.
   * @returns {{ok:boolean, code?:string, conflictCount?:number}}
   */
  function merge(baseValue, oursValue, theirsValue) {
    const eol = /\r\n/.test(String(oursValue)) || /\r\n/.test(String(baseValue)) ? '\r\n' : '\n';
    const base = split(baseValue);
    const ours = split(oursValue);
    const theirs = split(theirsValue);
    const built = buildSegments(base, ours, theirs, eqStrict, inlineLines);
    const code = compose(built.segments, []).join(eol);
    if (built.conflicts) return { ok: false, conflict: true, code: code, conflictCount: built.conflicts };
    return { ok: true, code: code, conflictCount: 0 };
  }

  /**
   * Detailed merge for per-block conflict resolution.
   * @returns {{ok:boolean, segments:Array, conflictCount:number}}
   */
  function segments(baseValue, oursValue, theirsValue) {
    const base = split(baseValue);
    const ours = split(oursValue);
    const theirs = split(theirsValue);
    const built = buildSegments(base, ours, theirs, eqStrict, inlineLines);
    return {
      ok: built.conflicts === 0,
      segments: built.segments.map(s => ({
        type: s.type,
        start: s.start,
        end: s.end,
        base: s.base.slice(),
        out: s.out.slice(),
        theirs: s.theirs ? s.theirs.slice() : null,
        baseText: s.base.join('\n'),
        oursText: s.out.join('\n'),
        theirsText: s.theirs ? s.theirs.join('\n') : '',
      })),
      conflictCount: built.conflicts,
    };
  }

  return {
    merge: merge,
    mergeSegments: segments,
    segments: segments,
    compose: compose,
    diffHunks: diffHunks,
  };
});

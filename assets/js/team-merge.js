/* Shared draft merge · line-based diff3
 * Used by the 2V2 co-op editor to combine two writers without dropping edits.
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
  function sameLines(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }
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

  /* LCS-backed line hunks. Each hunk replaces base[start:end] with lines. */
  function diffHunks(base, changed) {
    const n = base.length, m = changed.length;
    if (!n && !m) return [];
    if (!n) return [{ start: 0, end: 0, lines: changed.slice() }];
    if (!m) return [{ start: 0, end: n, lines: [] }];

    /* Defensive cap: real editor drafts are small; avoid huge matrices. */
    if (n * m > 4000000) {
      const prefix = commonPrefix(base, changed);
      const suffix = commonSuffix(base, changed, prefix);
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
        row[j] = base[i] === changed[j] ? next[j + 1] + 1 : Math.max(next[j], row[j + 1]);
      }
    }

    const hunks = [];
    let i = 0, j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && base[i] === changed[j]) { i++; j++; continue; }
      const startI = i, startJ = j;
      while (i < n || j < m) {
        if (i < n && j < m && base[i] === changed[j]) break;
        if (j >= m || (i < n && dp[i + 1][j] >= dp[i][j + 1])) i++;
        else j++;
      }
      if (startI !== i || startJ !== j) {
        hunks.push({ start: startI, end: i, lines: changed.slice(startJ, j) });
      }
    }
    return hunks;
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

  function coarseMerge(base, ours, theirs, eol) {
    const prefix = commonPrefix(base, ours);
    const suffix = commonSuffix(base, ours, prefix);
    const oursMiddle = ours.slice(prefix, ours.length - suffix);
    const baseMiddle = base.slice(prefix, base.length - suffix);
    const theirPrefix = commonPrefix(base, theirs);
    const theirSuffix = commonSuffix(base, theirs, theirPrefix);
    const theirsMiddle = theirs.slice(theirPrefix, theirs.length - theirSuffix);
    if (sameLines(oursMiddle, baseMiddle)) return { ok: true, code: theirs.join(eol) };
    if (sameLines(theirsMiddle, baseMiddle)) return { ok: true, code: ours.join(eol) };
    if (sameLines(oursMiddle, theirsMiddle) && prefix === theirPrefix && suffix === theirSuffix) {
      return { ok: true, code: ours.join(eol) };
    }
    return { ok: false, conflict: true };
  }

  /**
   * Merge two drafts against their common base.
   * @returns {{ok:boolean, code?:string, conflict?:boolean}}
   */
  function merge(baseValue, oursValue, theirsValue) {
    const base = split(baseValue);
    const ours = split(oursValue);
    const theirs = split(theirsValue);
    const eol = /\r\n/.test(String(oursValue)) || /\r\n/.test(String(baseValue)) ? '\r\n' : '\n';
    if (sameLines(ours, theirs)) return { ok: true, code: ours.join(eol) };
    if (sameLines(ours, base)) return { ok: true, code: theirs.join(eol) };
    if (sameLines(theirs, base)) return { ok: true, code: ours.join(eol) };

    if (base.length * Math.max(ours.length, theirs.length) > 4000000) {
      return coarseMerge(base, ours, theirs, eol);
    }

    const a = diffHunks(base, ours);
    const b = diffHunks(base, theirs);
    if (!a.length) return { ok: true, code: theirs.join(eol) };
    if (!b.length) return { ok: true, code: ours.join(eol) };

    const out = [];
    let ia = 0, ib = 0, pos = 0;
    while (ia < a.length || ib < b.length) {
      if (ia >= a.length) {
        const h = b[ib++];
        out.push(...base.slice(pos, h.start), ...h.lines);
        pos = h.end;
        continue;
      }
      if (ib >= b.length) {
        const h = a[ia++];
        out.push(...base.slice(pos, h.start), ...h.lines);
        pos = h.end;
        continue;
      }

      const ha = a[ia], hb = b[ib];
      if (sameLines(ha.lines, hb.lines) && ha.start === hb.start && ha.end === hb.end) {
        out.push(...base.slice(pos, ha.start), ...ha.lines);
        pos = ha.end;
        ia++; ib++;
        continue;
      }
      if (!overlaps(ha, hb)) {
        if (ha.start < hb.start || (ha.start === hb.start && ha.end <= hb.end)) {
          out.push(...base.slice(pos, ha.start), ...ha.lines);
          pos = ha.end;
          ia++;
        } else {
          out.push(...base.slice(pos, hb.start), ...hb.lines);
          pos = hb.end;
          ib++;
        }
        continue;
      }

      /* Collect a transitive cluster of overlapping hunks from both sides. */
      const clusterA = [ha], clusterB = [hb];
      ia++; ib++;
      let clusterStart = Math.min(ha.start, hb.start);
      let clusterEnd = Math.max(ha.end, hb.end);
      let changed = true;
      while (changed) {
        changed = false;
        while (ia < a.length) {
          const h = a[ia];
          const hit = [...clusterA, ...clusterB].some(x => overlaps(h, x));
          if (!hit) break;
          clusterA.push(h); ia++;
          clusterStart = Math.min(clusterStart, h.start);
          clusterEnd = Math.max(clusterEnd, h.end);
          changed = true;
        }
        while (ib < b.length) {
          const h = b[ib];
          const hit = [...clusterA, ...clusterB].some(x => overlaps(h, x));
          if (!hit) break;
          clusterB.push(h); ib++;
          clusterStart = Math.min(clusterStart, h.start);
          clusterEnd = Math.max(clusterEnd, h.end);
          changed = true;
        }
      }

      const mergedA = applyHunks(base, clusterA, clusterStart, clusterEnd);
      const mergedB = applyHunks(base, clusterB, clusterStart, clusterEnd);
      if (!sameLines(mergedA, mergedB)) return { ok: false, conflict: true };
      out.push(...base.slice(pos, clusterStart), ...mergedA);
      pos = clusterEnd;
    }
    if (pos < base.length) out.push(...base.slice(pos));
    return { ok: true, code: out.join(eol) };
  }

  return { merge: merge, diffHunks: diffHunks };
});

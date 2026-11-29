#!/usr/bin/env python3
"""Build 30 new output-implementation tasks for C++/Java/JS/Python.

One shared task specification is rendered into four language banks. Every
expected output is produced by an independent Python reference solver below;
the generated files are then syntax-checked and exercised by the site app.
"""
from __future__ import annotations

import heapq
import json
import math
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VERSION = "20261129z125"


def lines(text: str):
    return text.strip("\n").splitlines()


def nums(text: str):
    return list(map(int, text.split()))


def out_rows(rows):
    return "\n".join(" ".join(map(str, row)) if isinstance(row, (list, tuple)) else str(row) for row in rows)


# ---------- reference solvers ----------
def s_pos_neg_zero(text: str) -> str:
    t = text.split(); n = int(t[0]); arr = list(map(int, t[1:1 + n]))
    return f"{sum(x > 0 for x in arr)} {sum(x == 0 for x in arr)} {sum(x < 0 for x in arr)}"


def s_adjacent_diff(text: str) -> str:
    t = text.split(); n = int(t[0]); arr = list(map(int, t[1:1 + n]))
    return " ".join(str(abs(arr[i + 1] - arr[i])) for i in range(n - 1))


def s_digit_square_sum(text: str) -> str:
    return str(sum(int(c) ** 2 for c in text.strip()))


def s_seconds_format(text: str) -> str:
    n = int(text.strip()); return f"{n // 3600:02d}:{n % 3600 // 60:02d}:{n % 60:02d}"


def s_median3(text: str) -> str:
    return str(sorted(nums(text))[1])


def s_char_types(text: str) -> str:
    line = text.rstrip("\n")
    letters = sum(c.isalpha() for c in line)
    digits = sum(c.isdigit() for c in line)
    return f"{letters} {digits} {len(line) - letters - digits}"


def s_right_pyramid(text: str) -> str:
    n = int(text.strip())
    return "\n".join(" " * (n - i) + "".join(str(j) for j in range(1, i + 1)) for i in range(1, n + 1))


def s_celsius_table(text: str) -> str:
    start, end, step = nums(text)
    return "\n".join(f"{c} {c * 9 / 5 + 32:.1f}" for c in range(start, end + 1, step))


def s_swap_ends(text: str) -> str:
    s = text.strip()
    return s[-1] + s[1:-1] + s[0] if len(s) > 1 else s


def s_trailing_zeroes(text: str) -> str:
    n = int(text.strip()); count = 0
    while n:
        n //= 5; count += n
    return str(count)


def s_matrix_border_sum(text: str) -> str:
    t = list(map(int, text.split())); n, m = t[0], t[1]; vals = t[2:]
    grid = [vals[i * m:(i + 1) * m] for i in range(n)]
    total = 0
    for i in range(n):
        for j in range(m):
            if i in (0, n - 1) or j in (0, m - 1):
                total += grid[i][j]
    return str(total)


def s_square_count(text: str) -> str:
    a, b = nums(text)
    return str(math.isqrt(b) - math.isqrt(a - 1))


def s_digital_root(text: str) -> str:
    n = int(text.strip()); return str((n - 1) % 9 + 1)


def s_score_bands(text: str) -> str:
    t = text.split(); n = int(t[0]); scores = list(map(int, t[1:1 + n]))
    bands = [0] * 5
    for s in scores:
        if s >= 90: bands[0] += 1
        elif s >= 80: bands[1] += 1
        elif s >= 70: bands[2] += 1
        elif s >= 60: bands[3] += 1
        else: bands[4] += 1
    return " ".join(map(str, bands))


def s_rle_decode(text: str) -> str:
    s = text.strip(); return "".join(ch * int(n) for ch, n in re.findall(r"([a-z])([0-9])", s))


def s_matrix_rotate(text: str) -> str:
    t = list(map(int, text.split())); n = t[0]; vals = t[1:]
    grid = [vals[i * n:(i + 1) * n] for i in range(n)]
    return "\n".join(" ".join(str(grid[n - 1 - r][c]) for r in range(n)) for c in range(n))


def s_date_valid(text: str) -> str:
    y, m, d = nums(text)
    if not 1 <= m <= 12 or d < 1: return "invalid"
    leap = y % 400 == 0 or (y % 4 == 0 and y % 100 != 0)
    days = [31, 29 if leap else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    return "valid" if d <= days[m - 1] else "invalid"


def s_word_len_dist(text: str) -> str:
    counts = Counter(len(w) for w in text.split())
    return "\n".join(f"{k}:{counts[k]}" for k in sorted(counts))


def s_meeting_rooms(text: str) -> str:
    t = list(map(int, text.split())); n = t[0]; vals = t[1:]
    intervals = [(vals[i * 2], vals[i * 2 + 1]) for i in range(n)]
    intervals.sort(); heap = []; best = 0
    for start, end in intervals:
        while heap and heap[0] <= start:
            heapq.heappop(heap)
        heapq.heappush(heap, end); best = max(best, len(heap))
    return str(best)


def s_min_paren_add(text: str) -> str:
    need = balance = 0
    for ch in text.strip():
        if ch == "(":
            balance += 1
        elif balance:
            balance -= 1
        else:
            need += 1
    return str(need + balance)


def s_max_square(text: str) -> str:
    t = list(map(int, text.split())); n, m = t[0], t[1]; vals = t[2:]
    grid = [vals[i * m:(i + 1) * m] for i in range(n)]
    dp = [0] * (m + 1); best = 0
    for i in range(1, n + 1):
        prev = 0
        for j in range(1, m + 1):
            cur = dp[j]
            if grid[i - 1][j - 1]:
                dp[j] = min(dp[j], dp[j - 1], prev) + 1
                best = max(best, dp[j])
            else:
                dp[j] = 0
            prev = cur
    return str(best)


def s_knapsack_count(text: str) -> str:
    t = list(map(int, text.split())); n, cap = t[0], t[1]; weights = t[2:2 + n]
    dp = [0] * (cap + 1); dp[0] = 1
    for w in weights:
        for s in range(cap, w - 1, -1):
            dp[s] += dp[s - w]
    return str(dp[cap])


def s_task_duration(text: str) -> str:
    ls = lines(text); n = int(ls[0]); duration = [0] * (n + 1); deps = [[] for _ in range(n + 1)]
    for i in range(1, n + 1):
        row = list(map(int, ls[i].split())); duration[i] = row[0]; deps[i] = row[2:2 + row[1]]
    memo = [0] * (n + 1)
    def finish(i):
        if memo[i]: return memo[i]
        memo[i] = duration[i] + max([finish(d) for d in deps[i]], default=0)
        return memo[i]
    return str(max(finish(i) for i in range(1, n + 1)))


def s_lcs_substring(text: str) -> str:
    a, b = lines(text)[:2]; best = 0
    dp = [0] * (len(b) + 1)
    for x in a:
        prev = 0
        for j, y in enumerate(b, 1):
            cur = dp[j]
            dp[j] = prev + 1 if x == y else 0
            best = max(best, dp[j]); prev = cur
    return str(best)


def s_wildcard(text: str) -> str:
    p, s = lines(text)[:2]; dp = [False] * (len(s) + 1); dp[0] = True
    for ch in p:
        if ch == "*":
            for j in range(1, len(s) + 1):
                dp[j] = dp[j] or dp[j - 1]
        else:
            for j in range(len(s), 0, -1):
                dp[j] = dp[j - 1] and (ch == "?" or ch == s[j - 1])
            dp[0] = False
    return "true" if dp[-1] else "false"


def s_max_xor(text: str) -> str:
    t = text.split(); n = int(t[0]); arr = list(map(int, t[1:1 + n])); best = 0
    for i in range(n):
        for j in range(i + 1, n):
            best = max(best, arr[i] ^ arr[j])
    return str(best)


def s_window_median(text: str) -> str:
    t = text.split(); n, k = int(t[0]), int(t[1]); arr = list(map(int, t[2:2 + n]))
    return " ".join(str(sorted(arr[i:i + k])[k // 2]) for i in range(n - k + 1))


def s_palindrome_insertions(text: str) -> str:
    s = text.strip(); r = s[::-1]; dp = [0] * (len(s) + 1)
    for x in s:
        prev = 0
        for j, y in enumerate(r, 1):
            cur = dp[j]
            dp[j] = prev + 1 if x == y else max(dp[j], dp[j - 1])
            prev = cur
    return str(len(s) - dp[-1])


def s_island_count(text: str) -> str:
    t = list(map(int, text.split())); n, m = t[0], t[1]; vals = t[2:]
    grid = [vals[i * m:(i + 1) * m] for i in range(n)]
    seen = [[False] * m for _ in range(n)]; count = 0
    for i in range(n):
        for j in range(m):
            if not grid[i][j] or seen[i][j]: continue
            count += 1; stack = [(i, j)]; seen[i][j] = True
            while stack:
                x, y = stack.pop()
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < n and 0 <= ny < m and grid[nx][ny] and not seen[nx][ny]:
                        seen[nx][ny] = True; stack.append((nx, ny))
    return str(count)


def s_min_path_sum(text: str) -> str:
    t = list(map(int, text.split())); n, m = t[0], t[1]; vals = t[2:]
    grid = [vals[i * m:(i + 1) * m] for i in range(n)]
    dp = [[0] * m for _ in range(n)]
    for i in range(n):
        for j in range(m):
            if i == 0 and j == 0: dp[i][j] = grid[i][j]
            elif i == 0: dp[i][j] = dp[i][j - 1] + grid[i][j]
            elif j == 0: dp[i][j] = dp[i - 1][j] + grid[i][j]
            else: dp[i][j] = min(dp[i - 1][j], dp[i][j - 1]) + grid[i][j]
    return str(dp[-1][-1])


SPECS = [
    dict(level="basic", slug="pos-neg-zero", title="正负零统计", subtitle="三种状态分别计数",
         brief="统计一行数字里正数、零和负数的个数。",
         goal="读入 n 个整数，按正数、零、负数的顺序输出三个计数，用空格分隔。",
         input="第一行一个整数 n；第二行 n 个整数（-10^6 ≤ ai ≤ 10^6）。",
         output="一行三个整数：positive zero negative。", concepts=["分类", "计数"], hints=["先初始化三个计数器，再逐个判断。", "0 既不是正数也不是负数，必须单独计数。"],
         cases=["6\n1 -2 0 3 -4 0", "4\n0 0 0 0", "3\n-1 -2 -3"], solve=s_pos_neg_zero),
    dict(level="basic", slug="adjacent-diff", title="相邻差", subtitle="看相邻元素变化多少",
         brief="输出数组中每对相邻元素的绝对差。",
         goal="读入 n 个整数，输出相邻两项的绝对差，共 n-1 个数，用空格分隔。",
         input="第一行整数 n（2 ≤ n ≤ 100）；第二行 n 个整数。",
         output="一行 n-1 个非负整数。", concepts=["数组", "绝对值"], hints=["从下标 1 开始，和前一个元素比较。", "不要忘记取绝对值，差可能是负数。"],
         cases=["5\n3 7 2 9 4", "2\n10 1", "4\n1 1 1 1"], solve=s_adjacent_diff),
    dict(level="basic", slug="digit-square-sum", title="数位平方和", subtitle="把每一位拆开再平方",
         brief="计算一个正整数所有数位的平方和。",
         goal="读入一个正整数 n，输出它每个十进制数位的平方之和。",
         input="一行一个正整数 n（1 ≤ n ≤ 10^9）。",
         output="一行一个整数。", concepts=["取余", "数位"], hints=["每次用 n % 10 取出最后一位。", "取完一位后 n /= 10，直到 n 为 0。"],
         cases=["123", "999", "1000"], solve=s_digit_square_sum),
    dict(level="basic", slug="seconds-format", title="秒数格式化", subtitle="把总秒数拆成时分秒",
         brief="把 0 到 86399 之间的秒数格式化为 HH:MM:SS。",
         goal="读入总秒数，输出零填充的时、分、秒，格式必须是 HH:MM:SS。",
         input="一行整数 s（0 ≤ s ≤ 86399）。",
         output="一行 HH:MM:SS。", concepts=["除法", "格式化"], hints=["小时是 s/3600，分钟是剩余秒数/60。", "输出时每个部分都补到两位，例如 1 要写 01。"],
         cases=["3661", "59", "86399"], solve=s_seconds_format),
    dict(level="basic", slug="median3", title="三数中位数", subtitle="排序后取中间",
         brief="读入三个整数，输出它们的中位数。",
         goal="输入三个整数，输出按大小排序后位于中间的那个数。",
         input="一行三个整数，范围 -10^9 到 10^9。",
         output="一行一个整数。", concepts=["排序", "中位数"], hints=["三个数可以直接排序，也可以两两比较。", "重复值也算正常输入，例如 7 7 2 的中位数是 7。"],
         cases=["3 1 2", "-5 -1 -3", "7 7 2"], solve=s_median3),
    dict(level="basic", slug="char-types", title="字符类型统计", subtitle="字母、数字和其他",
         brief="统计一行文本中字母、数字和其他字符的数量。",
         goal="读入一行文本（可含空格），输出字母、数字、其他字符三个计数，用空格分隔。",
         input="一行文本，长度不超过 1000。",
         output="一行三个整数 letters digits others。", concepts=["字符判断", "遍历"], hints=["字母用 isalpha/Character.isLetter 一类判断。", "空格和标点都算其他字符，不要跳过。"],
         cases=["Ab3 x!", "abc", "123"], solve=s_char_types),
    dict(level="basic", slug="right-pyramid", title="右对齐数字金字塔", subtitle="空格与数字一起排版",
         brief="输出 n 行右对齐的数字金字塔。",
         goal="读入 n，输出 n 行：第 i 行先用空格补齐到宽度 n，再写 1 到 i，数字之间不空格。",
         input="一行整数 n（1 ≤ n ≤ 9）。",
         output="n 行，每行长度都是 n。", concepts=["循环", "右对齐"], hints=["第 i 行前面的空格数是 n-i。", "数字部分直接拼接 1..i，不要插入额外空格。"],
         cases=["3", "5", "1"], solve=s_right_pyramid),
    dict(level="basic", slug="celsius-table", title="摄氏华氏表", subtitle="按步长生成换算表",
         brief="按起始、结束和步长输出摄氏到华氏的换算表。",
         goal="读入 start、end、step，逐行输出 `摄氏 华氏`，华氏保留一位小数。",
         input="一行三个整数 start end step，step > 0，范围在 -100 到 200。",
         output="每行两个数，用空格分隔；华氏保留一位小数。", concepts=["区间", "格式化"], hints=["用 range(start, end+1, step) 生成每个摄氏值。", "华氏公式是 C × 9 / 5 + 32，输出固定一位小数。"],
         cases=["0 20 10", "-10 0 5", "100 100 1"], solve=s_celsius_table),
    dict(level="basic", slug="swap-ends", title="首尾交换", subtitle="只换第一个和最后一个",
         brief="把字符串的第一个字符和最后一个字符交换。",
         goal="读入一行非空 ASCII 字符串，输出去掉换行后首尾交换的结果。",
         input="一行字符串，长度 2 到 100，只含可见 ASCII 字符。",
         output="一行交换后的字符串。", concepts=["字符串", "切片"], hints=["长度至少为 2，可以直接用切片拼接。", "中间部分保持不变，不要把整串反转。"],
         cases=["hello", "ab", "abcde"], solve=s_swap_ends),
    dict(level="basic", slug="trailing-zeroes", title="阶乘尾零", subtitle="数 5 的因子",
         brief="计算 n! 末尾有多少个连续的 0。",
         goal="读入 n，输出 n! 十进制表示末尾连续 0 的个数。",
         input="一行整数 n（0 ≤ n ≤ 1000）。",
         output="一行一个整数。", concepts=["阶乘", "因子 5"], hints=["末尾 0 来自因子 10=2×5，2 足够多，只需数 5。", "n/5 + n/25 + n/125 + … 就是答案。"],
         cases=["5", "10", "25"], solve=s_trailing_zeroes),
    dict(level="intermediate", slug="matrix-border-sum", title="矩阵边界和", subtitle="只加最外圈",
         brief="计算矩阵最外圈元素的和。",
         goal="读入 n 行 m 列矩阵，输出第一行、最后一行、第一列、最后一列所有元素的和（角格只算一次）。",
         input="第一行 n m；接下来 n 行，每行 m 个整数。",
         output="一行一个整数。", concepts=["二维数组", "边界"], hints=["遍历所有格子，判断 i 是否为 0/n-1 或 j 是否为 0/m-1。", "单行或单列时所有元素都是边界，不要漏算。"],
         cases=["3 3\n1 2 3\n4 5 6\n7 8 9", "1 5\n1 2 3 4 5", "2 2\n1 2\n3 4"], solve=s_matrix_border_sum),
    dict(level="intermediate", slug="square-count", title="完全平方数计数", subtitle="区间内有多少个平方数",
         brief="统计闭区间 [a,b] 内完全平方数的个数。",
         goal="读入 a、b，输出满足 a ≤ k² ≤ b 的整数 k 的数量。",
         input="一行两个整数 a b（1 ≤ a ≤ b ≤ 10^9）。",
         output="一行一个整数。", concepts=["平方根", "区间"], hints=["k 的范围是 ceil(sqrt(a)) 到 floor(sqrt(b))。", "用整数平方根避免浮点误差。"],
         cases=["1 10", "10 20", "15 15"], solve=s_square_count),
    dict(level="intermediate", slug="digital-root", title="数字根", subtitle="反复求数位和",
         brief="把一个数的各位相加，直到只剩一位。",
         goal="读入正整数 n，重复把各位数字相加，输出最后得到的一位数。",
         input="一行正整数 n（1 ≤ n ≤ 10^18）。",
         output="一行一个 1 到 9 的整数。", concepts=["数位和", "循环"], hints=["可以用 while(n>=10) 反复求数位和。", "也有公式 (n-1)%9+1，注意 n 为正数。"],
         cases=["9875", "999", "10"], solve=s_digital_root),
    dict(level="intermediate", slug="score-bands", title="成绩分段统计", subtitle="五个区间分别计数",
         brief="统计成绩落在五个区间的人数。",
         goal="读入 n 个 0 到 100 的分数，按 90-100、80-89、70-79、60-69、0-59 的顺序输出人数。",
         input="第一行 n；第二行 n 个整数分数。",
         output="一行五个整数，用空格分隔。", concepts=["区间", "计数"], hints=["按从高到低的顺序判断，避免 90 被算进 80 档。", "100 属于第一档，0 属于最后一档。"],
         cases=["5\n95 82 71 65 50", "2\n100 90", "2\n59 60"], solve=s_score_bands),
    dict(level="intermediate", slug="rle-decode", title="字符串解压", subtitle="把字母和次数还原",
         brief="把 a3b2 这样的游程编码还原成字符串。",
         goal="读入由小写字母和一位数字组成的编码串，按“字母重复数字次”还原。",
         input="一行编码串，长度 2 到 100，字母后一定跟一位数字 1-9。",
         output="一行还原后的字符串。", concepts=["字符串", "游程编码"], hints=["每次读一个字母，再读紧跟的一位数字。", "数字只有一位，不需要处理多位数。"],
         cases=["a3b2c1", "x1y1", "z9"], solve=s_rle_decode),
    dict(level="intermediate", slug="matrix-rotate", title="矩阵顺时针旋转", subtitle="行列互换再翻转",
         brief="把 n×n 矩阵顺时针旋转 90 度。",
         goal="读入 n 行 n 列矩阵，输出顺时针旋转 90 度后的矩阵。",
         input="第一行 n；接下来 n 行，每行 n 个整数。",
         output="n 行，每行 n 个整数。", concepts=["矩阵", "旋转"], hints=["新矩阵第 i 行第 j 列来自原矩阵第 n-1-j 行第 i 列。", "先转置再左右翻转也可以。"],
         cases=["2\n1 2\n3 4", "3\n1 2 3\n4 5 6\n7 8 9", "1\n5"], solve=s_matrix_rotate),
    dict(level="intermediate", slug="date-valid", title="日期合法性", subtitle="月份天数和闰年",
         brief="判断给定的年月日是否是合法日期。",
         goal="读入 y m d，合法输出 valid，不合法输出 invalid；闰年规则按公历。",
         input="一行三个整数 y m d。",
         output="一行 valid 或 invalid。", concepts=["闰年", "月份天数"], hints=["先判断月份在 1..12，再查该月天数。", "闰年：能被 400 整除，或能被 4 整除但不能被 100 整除。"],
         cases=["2024 2 29", "2023 2 29", "2024 4 31"], solve=s_date_valid),
    dict(level="intermediate", slug="word-len-dist", title="单词长度分布", subtitle="按长度统计词数",
         brief="统计一句话中每种单词长度出现了多少次。",
         goal="读入一行由小写字母和空格组成的句子，按长度升序输出 `长度:个数`。",
         input="一行单词，单词之间用单个空格分隔，长度不超过 1000。",
         output="每行一个 `长度:个数`。", concepts=["分词", "计数"], hints=["按空格 split 得到单词，长度就是字符串长度。", "只输出出现过的长度，按长度升序。"],
         cases=["a bb cc ddd", "one two three", "hi"], solve=s_word_len_dist),
    dict(level="intermediate", slug="meeting-rooms", title="会议房间数", subtitle="区间重叠的最少房间",
         brief="给定若干会议区间，求最少需要几间会议室。",
         goal="读入 n 个 [start, end] 区间，输出同时进行的会议的最大数量；结束时间等于下一场开始可以复用同一间。",
         input="第一行 n；接下来 n 行，每行两个整数 start end。",
         output="一行一个整数。", concepts=["区间", "堆"], hints=["按开始时间排序，用小根堆维护正在使用的结束时间。", "开始前先把 end ≤ start 的会议弹出，表示房间已释放。"],
         cases=["3\n0 30\n5 10\n15 20", "3\n0 10\n10 20\n20 30", "3\n1 4\n2 5\n3 6"], solve=s_meeting_rooms),
    dict(level="intermediate", slug="min-paren-add", title="最少补括号", subtitle="让括号序列合法",
         brief="计算最少添加多少个括号才能让序列合法。",
         goal="读入只含左右圆括号的字符串，输出最少需要添加的括号数。",
         input="一行括号串，长度不超过 1000。",
         output="一行一个整数。", concepts=["括号", "贪心"], hints=["遇到右括号时，如果当前没有可配对的左括号，就必须补一个左括号。", "扫描结束后，还剩下的左括号数量也要补右括号。"],
         cases=["())", "(((", "())("], solve=s_min_paren_add),
    dict(level="challenge", slug="max-square", title="最大全 1 正方形", subtitle="二维动态规划",
         brief="在 0/1 矩阵中找面积最大的全 1 正方形。",
         goal="读入 n 行 m 列 0/1 矩阵，输出最大全 1 正方形的边长。",
         input="第一行 n m；接下来 n 行，每行 m 个 0 或 1。",
         output="一行一个整数边长。", concepts=["动态规划", "矩阵"], hints=["dp[i][j] 表示以 (i,j) 为右下角的最大正方形边长。", "转移是 min(上, 左, 左上)+1，遇到 0 就清零。"],
         cases=["3 3\n1 1 0\n1 1 1\n1 1 1", "4 4\n1 1 1 1\n1 1 1 1\n1 1 1 1\n1 1 1 1", "2 2\n1 1\n1 0"], solve=s_max_square),
    dict(level="challenge", slug="knapsack-count", title="背包方案数", subtitle="恰好装满有多少种选法",
         brief="统计和为指定容量的子集个数。",
         goal="读入 n 个物品重量和容量 cap，统计重量和恰好等于 cap 的不同子集数量。",
         input="第一行 n cap；第二行 n 个正整数重量。",
         output="一行一个整数方案数。", concepts=["0/1 背包", "计数"], hints=["dp[s] 表示和为 s 的方案数，初始 dp[0]=1。", "每个物品只能选一次，容量要倒序更新。"],
         cases=["4 5\n1 2 3 4", "3 3\n1 1 1", "4 4\n1 1 2 2"], solve=s_knapsack_count),
    dict(level="challenge", slug="task-duration", title="任务最短完成时间", subtitle="DAG 上的最长路径",
         brief="给定任务时长和依赖关系，求整个项目最早完成时间。",
         goal="读入 n 个任务，每个任务给出 duration 和依赖任务编号，任务可并行；输出所有任务完成的最早时间。",
         input="第一行 n；接下来 n 行：duration k dep1 ... depk（依赖编号从 1 开始，k 可以为 0）。",
         output="一行一个整数，表示项目完成时间。", concepts=["拓扑排序", "DAG", "动态规划"], hints=["一个任务的完成时间 = 自身时长 + 所有依赖任务的最晚完成时间。", "依赖关系是 DAG，可以记忆化递归或拓扑排序。"],
         cases=["3\n3 0\n2 1 1\n4 2 1 2", "4\n2 0\n3 0\n4 2 1 2\n1 1 3", "5\n2 0\n2 0\n2 0\n2 0\n2 0"], solve=s_task_duration),
    dict(level="challenge", slug="lcs-substring", title="最长公共子串", subtitle="连续子串不是子序列",
         brief="求两个字符串的最长公共连续子串长度。",
         goal="读入两行小写字符串，输出它们最长公共连续子串的长度。",
         input="两行，每行一个小写字符串，长度不超过 1000。",
         output="一行一个整数。", concepts=["动态规划", "字符串"], hints=["dp[i][j] 表示以 a[i]、b[j] 结尾的最长公共后缀长度。", "字符不同就清零；答案是所有 dp 的最大值。"],
         cases=["abcde\nbcdx", "abc\ndef", "aaaa\naa"], solve=s_lcs_substring),
    dict(level="challenge", slug="wildcard", title="通配符匹配", subtitle="问号和星号",
         brief="判断带 ? 和 * 的模式能否匹配整个字符串。",
         goal="读入模式串和文本串，? 匹配任意一个字符，* 匹配任意长度（包括 0），输出 true 或 false。",
         input="第一行模式串；第二行文本串，只含小写字母、?、*。",
         output="一行 true 或 false。", concepts=["动态规划", "通配符"], hints=["dp[j] 表示模式前缀能否匹配文本前 j 个字符。", "* 可以从空串转移，也可以从左边已匹配的状态继续扩展。"],
         cases=["a?c\nabc", "a*\naaab", "a?c\nab"], solve=s_wildcard),
    dict(level="challenge", slug="max-xor", title="最大异或对", subtitle="选两个数让异或最大",
         brief="在数组中找一对数，使它们的异或值最大。",
         goal="读入 n 个非负整数，输出任意两个不同元素异或的最大值。",
         input="第一行 n（2 ≤ n ≤ 1000）；第二行 n 个整数（0 ≤ ai < 2^31）。",
         output="一行一个整数。", concepts=["位运算", "异或"], hints=["暴力两两比较在 n ≤ 1000 时也可以接受。", "异或没有进位，最大位尽量取 1。"],
         cases=["3\n1 2 3", "3\n5 1 4", "2\n7 7"], solve=s_max_xor),
    dict(level="challenge", slug="window-median", title="滑动窗口中位数", subtitle="固定奇数窗口",
         brief="输出每个长度为 k 的滑动窗口的中位数。",
         goal="读入 n、奇数 k 和数组，对每个窗口排序后取中间元素，按窗口顺序输出。",
         input="第一行 n k；第二行 n 个整数。k 为奇数且 k ≤ n。",
         output="一行 n-k+1 个整数，用空格分隔。", concepts=["滑动窗口", "排序"], hints=["窗口数量是 n-k+1，每个窗口单独排序即可。", "k 是奇数，中位数一定是窗口内第 k/2 个元素（从 0 开始数）。"],
         cases=["5 3\n1 3 2 5 4", "5 3\n9 1 8 2 7", "4 1\n4 1 9 2"], solve=s_window_median),
    dict(level="challenge", slug="palindrome-insertions", title="补成回文的最少插入", subtitle="插入字符不是删除",
         brief="计算最少插入多少个字符能把字符串变成回文。",
         goal="读入一行小写字符串，输出最少需要插入的字符数。",
         input="一行字符串，长度不超过 1000。",
         output="一行一个整数。", concepts=["回文", "LCS"], hints=["最少插入数 = n - 原串与反串的最长公共子序列长度。", "公共子序列不要求连续，和公共子串不同。"],
         cases=["abc", "aba", "ab"], solve=s_palindrome_insertions),
    dict(level="challenge", slug="island-count", title="岛屿数量", subtitle="四方向连通块",
         brief="统计 0/1 网格中上下左右连通的 1 的块数。",
         goal="读入 n 行 m 列 0/1 网格，输出四方向连通的 1 的岛屿数量。",
         input="第一行 n m；接下来 n 行，每行 m 个 0 或 1。",
         output="一行一个整数。", concepts=["DFS", "连通块"], hints=["找到一个未访问的 1，就启动一次 DFS/BFS，把整块标记掉。", "只算上下左右，不算斜对角。"],
         cases=["3 3\n1 1 0\n1 0 0\n0 0 1", "2 2\n1 1\n1 1", "2 3\n0 0 0\n0 0 0"], solve=s_island_count),
    dict(level="challenge", slug="min-path-sum", title="网格最小路径和", subtitle="只能向右或向下",
         brief="从左上角走到右下角，求路径上数字之和的最小值。",
         goal="读入 n 行 m 列正整数网格，每一步只能向右或向下，输出最小路径和。",
         input="第一行 n m；接下来 n 行，每行 m 个正整数。",
         output="一行一个整数。", concepts=["动态规划", "网格"], hints=["第一行只能从左边来，第一列只能从上边来。", "其余格子取上边和左边的最小值再加当前格。"],
         cases=["3 3\n1 3 1\n1 5 1\n4 2 1", "2 2\n1 2\n3 4", "1 4\n1 2 3 4"], solve=s_min_path_sum),
]


STARTERS = {
    "java": """import java.util.*;

public class Main {{
    public static void main(String[] args) {{
        Scanner sc = new Scanner(System.in);
        // 题目：{title}
        // 读入输入，按题目要求输出
    }}
}}""",
    "javascript": """// input 是完整 stdin 字符串
// 题目：{title}
// 解析 input，按题目要求统一用 console.log 输出
""",
    "python": """import sys

def main():
    data = sys.stdin.read()
    # 题目：{title}
    # 解析 data，按题目要求 print

if __name__ == "__main__":
    main()
""",
    "cpp": """#include <bits/stdc++.h>
using namespace std;

int main() {{
    // 题目：{title}
    // 读入后按题目要求输出
    return 0;
}}""",
}

BANK_META = {
    "cpp": {"prefix": "c", "bank": "CPP_OUTPUT_BANK", "file": "assets/js/cpp-output/cpp-output-z125.js", "offset": 35},
    "java": {"prefix": "j", "bank": "JAVA_OUTPUT_BANK", "file": "assets/js/java-output/java-output-z125.js", "offset": 36},
    "javascript": {"prefix": "o", "bank": "JS_OUTPUT_BANK", "file": "assets/js/javascript-output/javascript-output-z125.js", "offset": 47},
    "python": {"prefix": "p", "bank": "PYTHON_OUTPUT_BANK", "file": "assets/js/python-output/python-output-z125.js", "offset": 42},
}


def make_cases(spec):
    cases = []
    for index, stdin in enumerate(spec["cases"]):
        label = "公开样例" if index == 0 else f"隐藏用例 {index}"
        cases.append({"label": label, "stdin": stdin, "expected": spec["solve"](stdin)})
    return cases


def build_records(lang):
    meta = BANK_META[lang]
    records = []
    level_index = {"basic": 0, "intermediate": 0, "challenge": 0}
    for spec in SPECS:
        level_index[spec["level"]] += 1
        no = meta["offset"] + level_index[spec["level"]] - 1 + (0 if spec["level"] == "basic" else 10)
        # basic/intermediate/challenge occupy separate 10-number windows
        if spec["level"] == "intermediate":
            no = meta["offset"] + 10 + level_index[spec["level"]] - 1
        elif spec["level"] == "challenge":
            no = meta["offset"] + 20 + level_index[spec["level"]] - 1
        cases = make_cases(spec)
        record = {
            "id": f"z125-{meta['prefix']}{len(records) + 1:02d}",
            "level": spec["level"],
            "no": no,
            "title": spec["title"],
            "subtitle": spec["subtitle"],
            "brief": spec["brief"],
            "goal": spec["goal"],
            "hints": spec["hints"],
            "testCases": cases,
            "sampleStdin": cases[0]["stdin"],
            "sampleStdout": cases[0]["expected"],
            "starter": STARTERS[lang].format(title=spec["title"]),
            "fastMs": {"cpp": 40, "java": 120, "javascript": 30, "python": 60}[lang],
            "concepts": spec["concepts"],
            "input": spec["input"],
            "output": spec["output"],
        }
        records.append(record)
    return records


def main():
    for lang, meta in BANK_META.items():
        records = build_records(lang)
        assert len(records) == 30
        payload = (
            "/* z125 · +30 道输出实现题（三档各 10 题），expected 由 Python 参考实现生成。 */\n"
            f"(function (bank, tasks) {{\n"
            "  if (!bank || !Array.isArray(bank.tasks)) return;\n"
            "  bank.tasks.push.apply(bank.tasks, tasks);\n"
            f"  bank.version = '{VERSION}';\n"
            f"}})(window.{meta['bank']}, "
            + json.dumps(records, ensure_ascii=False, indent=2)
            + ");\n"
        )
        path = ROOT / meta["file"]
        path.write_text(payload, encoding="utf-8")
        print(f"{lang}: {len(records)} tasks -> {path.relative_to(ROOT)}")


if __name__ == "__main__":
    main()

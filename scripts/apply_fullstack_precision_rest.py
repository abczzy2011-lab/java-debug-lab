# -*- coding: utf-8 -*-
"""把 8 门全栈课程的 1–10 章注入逐课精确内容；第 11 章生产专修保持原样。"""
from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))

from fullstack_curriculum import MODULES  # noqa: E402
from fullstack_precision_rest_a import PACKS as PACKS_A  # noqa: E402

try:
    from fullstack_precision_rest_b import PACKS as PACKS_B  # noqa: E402
except ImportError:
    PACKS_B = {}
try:
    from fullstack_precision_rest_c import PACKS as PACKS_C  # noqa: E402
except ImportError:
    PACKS_C = {}
try:
    from fullstack_precision_rest_d import PACKS as PACKS_D  # noqa: E402
except ImportError:
    PACKS_D = {}

PACKS = {}
for source in (PACKS_A, PACKS_B, PACKS_C, PACKS_D):
    PACKS.update(source)

PROJECTS = {m['id']: m for m in MODULES}


def load_cfg(path: Path):
    text = path.read_text(encoding='utf-8')
    marker = 'window.FS_COURSE_CFG = '
    body = text[text.index(marker) + len(marker):].strip()
    if body.endswith(';'):
        body = body[:-1]
    return json.loads(body), text


def dump_cfg(path: Path, cfg, source: str):
    payload = (
        f'/* {source} · 逐课精确内容（z124）。 */\n'
        'window.FS_COURSE_CFG = ' + json.dumps(cfg, ensure_ascii=False, indent=2) + ';\n'
    )
    path.write_text(payload, encoding='utf-8')


def first_sentence(text: str, limit: int = 150) -> str:
    text = text.strip()
    for sep in ('。', '；'):
        i = text.find(sep)
        if 0 < i < limit:
            return text[:i + 1]
    return text[:limit].rstrip() + ('…' if len(text) > limit else '')


def check_clause(text: str, limit: int = 120) -> str:
    text = text.strip()
    for marker in ('检查：', '先检查：'):
        if marker in text:
            text = text.split(marker, 1)[1]
            break
    return first_sentence(text, limit)


def enrich(cfg, course, module, pack):
    used = 0
    for chapter in cfg['chapters']:
        number = int(chapter.get('number') or 0)
        if number > 10:
            continue
        chapter_pack = pack.get(number)
        if not chapter_pack:
            raise SystemExit(f'missing pack {course} chapter {number}')
        cur_chapter = module['chapters'][number - 1]
        for index, lesson in enumerate(chapter['lessons'][:5], start=0):
            if index >= len(chapter_pack['notes']) or index >= len(chapter_pack['drills']):
                raise SystemExit(f'short pack {course} {number}-{index + 1}')
            used += 1
            note = chapter_pack['notes'][index]
            drill = chapter_pack['drills'][index]
            errors = chapter_pack['errors']
            lesson['lead'] = note
            topics = cur_chapter['topics']
            before = topics[index - 1] if index > 0 else '上一章的验收'
            after = topics[index + 1] if index < len(topics) - 1 else '下一章的综合任务'
            lesson['sections'] = [
                {
                    'h': '精确口径：本课只钉住一个点',
                    'p': (
                        note
                        + f"\n\n本课位于本章第 {index + 1}/5 个口径：上一课是「{before}」，下一课是「{after}」。"
                        '不要把相邻课的概念混进来；先能分别说清三者的输入、输出和失败条件，再谈组合。'
                    ),
                },
                {
                    'h': '深入一层：机制与代价',
                    'p': (
                        chapter_pack['thesis']
                        + f"\n\n这一层的典型代价是：{cur_chapter['pitfall']}"
                        + ' 先能解释代价，再判断它是否值得接进项目；只会背“是什么”不算掌握。'
                    ),
                },
                {
                    'h': '最小验证：先跑基线，再改一个变量',
                    'p': (
                        drill
                        + '\n\n下面的基线命令先原样跑一次，保存输出；再按本课的动作只改一个参数或输入。'
                        '没有基线，就无法判断差异来自代码、环境还是网络。'
                    ),
                    'code': cur_chapter['lab'],
                    'output': cur_chapter['output'],
                    'tip': cur_chapter['pitfall'],
                },
                {
                    'h': '排错清单：按症状定位',
                    'p': '\n\n'.join('• ' + item for item in errors),
                },
                {
                    'h': '接进课程社区：从能跑变成能交付',
                    'p': (
                        f"在{module['project']}里，本章的场景是：{cur_chapter['summary']}\n\n"
                        f"本章要交付的是：{cur_chapter['deliver']}。把上面的验证动作落进 README、脚本、代码或测试；"
                        '至少留下一条别人能重跑的命令，以及一条失败时会变红的断言。'
                    ),
                },
                {
                    'h': '边界、反例与验收',
                    'p': (
                        f"边界先记牢：{chapter_pack['boundary']}\n\n"
                        f"反例：只跑成功路径、不制造失败，就会把“碰巧能跑”误判成“已经掌握”。\n\n"
                        f"验收：{drill} 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。"
                    ),
                },
            ]
            lesson['points'] = [
                first_sentence(note, 110),
                f"能独立解释「{lesson['title'].split(' ', 1)[-1]}」的输入、输出和失败条件。",
                f"失败时先检查：{first_sentence(errors[0], 96)}",
                f"交付证据：{drill}",
            ]
            lesson['practice'] = f"完成本课验证：{drill} 把命令、输出和失败提示写进 README 或测试。"
        chapter['goals'] = [
            f"能解释本章核心：{first_sentence(chapter_pack['thesis'], 96)}",
            f"能跑通最小验证：{first_sentence(chapter_pack['drills'][0], 96)}",
            f"能定位一类失败：{check_clause(chapter_pack['errors'][0], 96)}",
            f"能交付章节产物：{first_sentence(cur_chapter['deliver'], 96)}",
        ]
        chapter['precision'] = {
            'thesis': chapter_pack.get('thesis') or chapter.get('summary') or '',
            'goals': chapter.get('goals') or [],
            'rules': [
                first_sentence(note, 120)
                for note in chapter_pack['notes'][:4]
            ],
            'errors': chapter_pack['errors'][:3],
            'boundary': chapter_pack['boundary'],
            'code': '',
            'output': '',
            'lang': '',
        }
    if used != 50:
        raise SystemExit(f'{course}: expected 50 lessons, enriched {used}')
    return used


def main():
    only = sys.argv[1:] or sorted(PACKS.keys())
    for course in only:
        if course == 'foundation':
            continue
        if course not in PACKS:
            print(f'skip {course}: no pack')
            continue
        module = PROJECTS.get(course)
        if not module:
            raise SystemExit(f'unknown module {course}')
        path = ROOT / f'assets/js/fullstack-courses/{course}.js'
        cfg, _ = load_cfg(path)
        used = enrich(cfg, course, module, PACKS[course])
        dump_cfg(path, cfg, module['title'])
        chars = len(json.dumps(cfg, ensure_ascii=False))
        print(f'{course}: enriched {used} lessons, json {chars} chars')


if __name__ == '__main__':
    main()

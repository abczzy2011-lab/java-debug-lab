#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把逐课精确内容注入全栈课程数据（只改 1–10 章基础课，保留第 11 章生产专修）。"""
from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'scripts'))

from fullstack_precision_foundation import DETAILS as FOUNDATION_DETAILS  # noqa: E402
from fullstack_precision_foundation_extra import EXTRA as FOUNDATION_EXTRA  # noqa: E402


def load_cfg(path: Path):
    text = path.read_text(encoding='utf-8')
    marker = 'window.FS_COURSE_CFG = '
    body = text[text.index(marker) + len(marker):].strip()
    if body.endswith(';'):
        body = body[:-1]
    return json.loads(body), text


def dump_cfg(path: Path, cfg, source: str):
    payload = (
        f'/* {source} · 逐课精确内容（z123）。 */\n'
        'window.FS_COURSE_CFG = ' + json.dumps(cfg, ensure_ascii=False, indent=2) + ';\n'
    )
    path.write_text(payload, encoding='utf-8')


def first_sentence(text: str, limit: int = 120) -> str:
    text = text.strip()
    for sep in ('。', '；'):
        i = text.find(sep)
        if 0 < i < limit:
            return text[:i + 1]
    return text[:limit].rstrip() + ('…' if len(text) > limit else '')


def enrich(cfg: dict, details: dict, extras: dict, project: str, source: str) -> int:
    used = 0
    for chapter in cfg['chapters']:
        number = int(chapter.get('number') or 0)
        if number > 10:
            continue
        for index, lesson in enumerate(chapter['lessons'][:5], start=1):
            key = f'{number}-{index}'
            detail = details.get(key)
            if not detail:
                raise SystemExit(f'missing precision detail: {key}')
            used += 1
            lesson['lead'] = first_sentence(detail['note']) + f" 这一课把「{lesson['title'].split(' ', 1)[-1]}」放进可复现实验，再接到课程社区。"
            extra = extras.get(key) or {}
            sections = [
                {
                    'h': '精确口径：先把概念钉准',
                    'p': detail['note'],
                },
            ]
            if extra.get('deep'):
                sections.append({'h': '深入一层：机制与代价', 'p': extra['deep']})
            sections.append(
                {
                    'h': f"最小验证：{lesson['title'].split(' ', 1)[-1]}",
                    'p': (
                        '只改一个变量，先拿到可重复的基线；示例以 macOS/Linux 为准，'
                        '路径、版本或 shell 不同时记录实际值，不要照抄预期。'
                    ),
                    'code': detail['code'],
                    'output': detail['output'],
                    'tip': detail['tip'],
                },
            )
            if extra.get('debug'):
                sections.append({
                    'h': '排错清单：按症状定位',
                    'p': '\n\n'.join('• ' + item for item in extra['debug']),
                })
            sections.extend([
                {
                    'h': '接进课程社区：从能跑变成能交付',
                    'p': (
                        f'在{project}里，这一章的项目场景是：{chapter.get("summary", "把本课能力接进真实工程链路")}'
                        f'\n\n本课对应的交付物是：{chapter.get("deliver", "一条可复查的证据")}。'
                        '先把上面的命令、断言或结构落进 README、脚本、代码或测试，再补一个失败分支；'
                        '不要只留下截图，留一条别人能重跑的命令和一条能回归的断言。'
                    ),
                },
                {
                    'h': '边界、反例与验收',
                    'p': (
                        f'边界先记牢：{detail["tip"]}\n\n'
                        f'验收：{detail["check"]} 做不到就回到最小验证重做，不要用“我看过了”代替“我跑过了”。'
                    ),
                },
            ])
            lesson['sections'] = sections
            lesson['points'] = [
                first_sentence(detail['note'], 96),
                f"能独立解释「{lesson['title'].split(' ', 1)[-1]}」的输入、输出和失败条件。",
                f"失败时先检查：{detail['tip']}",
                f"交付证据：{detail['check']}",
            ]
            lesson['practice'] = (
                f"在{project}中完成一次「{lesson['title'].split(' ', 1)[-1]}」的最小验证，"
                f"把命令、输出和失败提示写进 README 或测试。验收线：{detail['check']}"
            )
    if used != 50:
        raise SystemExit(f'expected 50 base lessons, enriched {used}')
    return used


def main():
    path = ROOT / 'assets/js/fullstack-courses/foundation.js'
    cfg, _ = load_cfg(path)
    used = enrich(cfg, FOUNDATION_DETAILS, FOUNDATION_EXTRA, '一个从单人脚本长成三人协作的课程社区仓库', '工程基础与 Git')
    dump_cfg(path, cfg, '工程基础与 Git')
    print(f'foundation: enriched {used} lessons, json {len(json.dumps(cfg, ensure_ascii=False))} chars')


if __name__ == '__main__':
    main()

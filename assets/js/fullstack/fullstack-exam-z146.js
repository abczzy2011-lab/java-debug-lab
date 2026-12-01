/* z146 · 全栈结业考试 60 -> 1000：每题 0.1 分，每科 100 题 / 10 分。 */
window.FULLSTACK_EXAM = Object.assign({}, window.FULLSTACK_EXAM, {
  "version": "20261201z146",
  "title": "全栈结业考试",
  "subtitle": "10 个科目，每科 100 题：20 道知识选择 + 20 道终端指令 + 60 道代码改错；共 1000 题，每题 0.1 分，满分 100。",
  "duration": "1000 题题库 · 建议分 10 次完成",
  "total": 100,
  "passing": 60,
  "rules": [
    "10 个科目各 100 题，共 1000 题；每题 0.1 分，总分 100 分。",
    "每科 20 道知识选择 + 20 道终端指令 + 60 道代码改错：每科 20×0.1 + 20×0.1 + 60×0.1 = 10 分。",
    "每道题只有一个正确选项或补丁；改错题选一个你认为能真正修好问题的补丁。",
    "终端指令题考常用命令、参数和排障顺序，不考冷门偏门参数。",
    "提交后自动评分，给出总分、等级、10 科分项和薄弱科目。",
    "未答题按 0 分计；答案会暂存在本机浏览器，刷新页面不会立刻丢失。"
  ],
  "questions": [
    {
      "id": "z146-fs-foundation-choice-foundation-choice-01",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "合并冲突后，下一步先做什么？ · 变式 1",
      "prompt": "你在 feature 分支执行 git merge main，终端提示冲突。此时最稳妥的下一步是？",
      "options": [
        {
          "text": "git status 列出冲突文件，编辑解决后 git add，再完成合并提交"
        },
        {
          "text": "git reset --hard 丢掉冲突，再重新 merge"
        },
        {
          "text": "删除 .git 目录后重新 clone"
        },
        {
          "text": "git push --force 覆盖远端"
        }
      ],
      "answer": 0,
      "explain": "冲突不是错误，是 Git 把决定权交给你。先用 git status 看清冲突文件，解决标记后 git add，再完成合并。reset --hard 会丢工作区，删 .git 会丢历史，force push 会覆盖远端提交。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-02",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "合并冲突后，下一步先做什么？ · 变式 2",
      "prompt": "你在 feature 分支执行 git merge main，终端提示冲突。此时最稳妥的下一步是？",
      "options": [
        {
          "text": "git status 列出冲突文件，编辑解决后 git add，再完成合并提交"
        },
        {
          "text": "git reset --hard 丢掉冲突，再重新 merge"
        },
        {
          "text": "删除 .git 目录后重新 clone"
        },
        {
          "text": "git push --force 覆盖远端"
        }
      ],
      "answer": 0,
      "explain": "冲突不是错误，是 Git 把决定权交给你。先用 git status 看清冲突文件，解决标记后 git add，再完成合并。reset --hard 会丢工作区，删 .git 会丢历史，force push 会覆盖远端提交。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-03",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "合并冲突后，下一步先做什么？ · 变式 3",
      "prompt": "你在 feature 分支执行 git merge main，终端提示冲突。此时最稳妥的下一步是？",
      "options": [
        {
          "text": "git push --force 覆盖远端"
        },
        {
          "text": "git status 列出冲突文件，编辑解决后 git add，再完成合并提交"
        },
        {
          "text": "git reset --hard 丢掉冲突，再重新 merge"
        },
        {
          "text": "删除 .git 目录后重新 clone"
        }
      ],
      "answer": 1,
      "explain": "冲突不是错误，是 Git 把决定权交给你。先用 git status 看清冲突文件，解决标记后 git add，再完成合并。reset --hard 会丢工作区，删 .git 会丢历史，force push 会覆盖远端提交。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-04",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "合并冲突后，下一步先做什么？ · 变式 4",
      "prompt": "你在 feature 分支执行 git merge main，终端提示冲突。此时最稳妥的下一步是？",
      "options": [
        {
          "text": "git push --force 覆盖远端"
        },
        {
          "text": "删除 .git 目录后重新 clone"
        },
        {
          "text": "git reset --hard 丢掉冲突，再重新 merge"
        },
        {
          "text": "git status 列出冲突文件，编辑解决后 git add，再完成合并提交"
        }
      ],
      "answer": 3,
      "explain": "冲突不是错误，是 Git 把决定权交给你。先用 git status 看清冲突文件，解决标记后 git add，再完成合并。reset --hard 会丢工作区，删 .git 会丢历史，force push 会覆盖远端提交。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-05",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "合并冲突后，下一步先做什么？ · 变式 5",
      "prompt": "你在 feature 分支执行 git merge main，终端提示冲突。此时最稳妥的下一步是？",
      "options": [
        {
          "text": "git reset --hard 丢掉冲突，再重新 merge"
        },
        {
          "text": "git push --force 覆盖远端"
        },
        {
          "text": "git status 列出冲突文件，编辑解决后 git add，再完成合并提交"
        },
        {
          "text": "删除 .git 目录后重新 clone"
        }
      ],
      "answer": 2,
      "explain": "冲突不是错误，是 Git 把决定权交给你。先用 git status 看清冲突文件，解决标记后 git add，再完成合并。reset --hard 会丢工作区，删 .git 会丢历史，force push 会覆盖远端提交。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-06",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "合并冲突后，下一步先做什么？ · 变式 6",
      "prompt": "你在 feature 分支执行 git merge main，终端提示冲突。此时最稳妥的下一步是？",
      "options": [
        {
          "text": "git push --force 覆盖远端"
        },
        {
          "text": "删除 .git 目录后重新 clone"
        },
        {
          "text": "git reset --hard 丢掉冲突，再重新 merge"
        },
        {
          "text": "git status 列出冲突文件，编辑解决后 git add，再完成合并提交"
        }
      ],
      "answer": 3,
      "explain": "冲突不是错误，是 Git 把决定权交给你。先用 git status 看清冲突文件，解决标记后 git add，再完成合并。reset --hard 会丢工作区，删 .git 会丢历史，force push 会覆盖远端提交。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-07",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "合并冲突后，下一步先做什么？ · 变式 7",
      "prompt": "你在 feature 分支执行 git merge main，终端提示冲突。此时最稳妥的下一步是？",
      "options": [
        {
          "text": "git status 列出冲突文件，编辑解决后 git add，再完成合并提交"
        },
        {
          "text": "git push --force 覆盖远端"
        },
        {
          "text": "删除 .git 目录后重新 clone"
        },
        {
          "text": "git reset --hard 丢掉冲突，再重新 merge"
        }
      ],
      "answer": 0,
      "explain": "冲突不是错误，是 Git 把决定权交给你。先用 git status 看清冲突文件，解决标记后 git add，再完成合并。reset --hard 会丢工作区，删 .git 会丢历史，force push 会覆盖远端提交。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-08",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "合并冲突后，下一步先做什么？ · 变式 8",
      "prompt": "你在 feature 分支执行 git merge main，终端提示冲突。此时最稳妥的下一步是？",
      "options": [
        {
          "text": "删除 .git 目录后重新 clone"
        },
        {
          "text": "git push --force 覆盖远端"
        },
        {
          "text": "git status 列出冲突文件，编辑解决后 git add，再完成合并提交"
        },
        {
          "text": "git reset --hard 丢掉冲突，再重新 merge"
        }
      ],
      "answer": 2,
      "explain": "冲突不是错误，是 Git 把决定权交给你。先用 git status 看清冲突文件，解决标记后 git add，再完成合并。reset --hard 会丢工作区，删 .git 会丢历史，force push 会覆盖远端提交。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-09",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "合并冲突后，下一步先做什么？ · 变式 9",
      "prompt": "你在 feature 分支执行 git merge main，终端提示冲突。此时最稳妥的下一步是？",
      "options": [
        {
          "text": "git push --force 覆盖远端"
        },
        {
          "text": "git reset --hard 丢掉冲突，再重新 merge"
        },
        {
          "text": "git status 列出冲突文件，编辑解决后 git add，再完成合并提交"
        },
        {
          "text": "删除 .git 目录后重新 clone"
        }
      ],
      "answer": 2,
      "explain": "冲突不是错误，是 Git 把决定权交给你。先用 git status 看清冲突文件，解决标记后 git add，再完成合并。reset --hard 会丢工作区，删 .git 会丢历史，force push 会覆盖远端提交。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-10",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "合并冲突后，下一步先做什么？ · 变式 10",
      "prompt": "你在 feature 分支执行 git merge main，终端提示冲突。此时最稳妥的下一步是？",
      "options": [
        {
          "text": "git reset --hard 丢掉冲突，再重新 merge"
        },
        {
          "text": "删除 .git 目录后重新 clone"
        },
        {
          "text": "git push --force 覆盖远端"
        },
        {
          "text": "git status 列出冲突文件，编辑解决后 git add，再完成合并提交"
        }
      ],
      "answer": 3,
      "explain": "冲突不是错误，是 Git 把决定权交给你。先用 git status 看清冲突文件，解决标记后 git add，再完成合并。reset --hard 会丢工作区，删 .git 会丢历史，force push 会覆盖远端提交。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-2-01",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "共享分支上撤销一次错误提交 · 变式 1",
      "prompt": "错误提交已经 push 到共享的 main，团队其他人可能已经拉取。最稳妥的撤销方式是？",
      "options": [
        {
          "text": "git revert 生成一个反向提交，再正常 push"
        },
        {
          "text": "git reset --hard 到上一个提交，再 force push"
        },
        {
          "text": "删除 .git 目录重新 clone"
        },
        {
          "text": "直接改文件再 amend 那个旧提交"
        }
      ],
      "answer": 0,
      "explain": "共享历史不要 force push。git revert 生成一个新的反向提交，保留历史且对所有人安全；reset + force 会重写远端，amend 旧提交也会分叉。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-2-02",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "共享分支上撤销一次错误提交 · 变式 2",
      "prompt": "错误提交已经 push 到共享的 main，团队其他人可能已经拉取。最稳妥的撤销方式是？",
      "options": [
        {
          "text": "git reset --hard 到上一个提交，再 force push"
        },
        {
          "text": "git revert 生成一个反向提交，再正常 push"
        },
        {
          "text": "直接改文件再 amend 那个旧提交"
        },
        {
          "text": "删除 .git 目录重新 clone"
        }
      ],
      "answer": 1,
      "explain": "共享历史不要 force push。git revert 生成一个新的反向提交，保留历史且对所有人安全；reset + force 会重写远端，amend 旧提交也会分叉。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-2-03",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "共享分支上撤销一次错误提交 · 变式 3",
      "prompt": "错误提交已经 push 到共享的 main，团队其他人可能已经拉取。最稳妥的撤销方式是？",
      "options": [
        {
          "text": "直接改文件再 amend 那个旧提交"
        },
        {
          "text": "删除 .git 目录重新 clone"
        },
        {
          "text": "git revert 生成一个反向提交，再正常 push"
        },
        {
          "text": "git reset --hard 到上一个提交，再 force push"
        }
      ],
      "answer": 2,
      "explain": "共享历史不要 force push。git revert 生成一个新的反向提交，保留历史且对所有人安全；reset + force 会重写远端，amend 旧提交也会分叉。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-2-04",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "共享分支上撤销一次错误提交 · 变式 4",
      "prompt": "错误提交已经 push 到共享的 main，团队其他人可能已经拉取。最稳妥的撤销方式是？",
      "options": [
        {
          "text": "git revert 生成一个反向提交，再正常 push"
        },
        {
          "text": "git reset --hard 到上一个提交，再 force push"
        },
        {
          "text": "直接改文件再 amend 那个旧提交"
        },
        {
          "text": "删除 .git 目录重新 clone"
        }
      ],
      "answer": 0,
      "explain": "共享历史不要 force push。git revert 生成一个新的反向提交，保留历史且对所有人安全；reset + force 会重写远端，amend 旧提交也会分叉。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-2-05",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "共享分支上撤销一次错误提交 · 变式 5",
      "prompt": "错误提交已经 push 到共享的 main，团队其他人可能已经拉取。最稳妥的撤销方式是？",
      "options": [
        {
          "text": "直接改文件再 amend 那个旧提交"
        },
        {
          "text": "删除 .git 目录重新 clone"
        },
        {
          "text": "git revert 生成一个反向提交，再正常 push"
        },
        {
          "text": "git reset --hard 到上一个提交，再 force push"
        }
      ],
      "answer": 2,
      "explain": "共享历史不要 force push。git revert 生成一个新的反向提交，保留历史且对所有人安全；reset + force 会重写远端，amend 旧提交也会分叉。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-2-06",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "共享分支上撤销一次错误提交 · 变式 6",
      "prompt": "错误提交已经 push 到共享的 main，团队其他人可能已经拉取。最稳妥的撤销方式是？",
      "options": [
        {
          "text": "删除 .git 目录重新 clone"
        },
        {
          "text": "git revert 生成一个反向提交，再正常 push"
        },
        {
          "text": "git reset --hard 到上一个提交，再 force push"
        },
        {
          "text": "直接改文件再 amend 那个旧提交"
        }
      ],
      "answer": 1,
      "explain": "共享历史不要 force push。git revert 生成一个新的反向提交，保留历史且对所有人安全；reset + force 会重写远端，amend 旧提交也会分叉。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-2-07",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "共享分支上撤销一次错误提交 · 变式 7",
      "prompt": "错误提交已经 push 到共享的 main，团队其他人可能已经拉取。最稳妥的撤销方式是？",
      "options": [
        {
          "text": "直接改文件再 amend 那个旧提交"
        },
        {
          "text": "git revert 生成一个反向提交，再正常 push"
        },
        {
          "text": "git reset --hard 到上一个提交，再 force push"
        },
        {
          "text": "删除 .git 目录重新 clone"
        }
      ],
      "answer": 1,
      "explain": "共享历史不要 force push。git revert 生成一个新的反向提交，保留历史且对所有人安全；reset + force 会重写远端，amend 旧提交也会分叉。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-2-08",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "共享分支上撤销一次错误提交 · 变式 8",
      "prompt": "错误提交已经 push 到共享的 main，团队其他人可能已经拉取。最稳妥的撤销方式是？",
      "options": [
        {
          "text": "删除 .git 目录重新 clone"
        },
        {
          "text": "直接改文件再 amend 那个旧提交"
        },
        {
          "text": "git reset --hard 到上一个提交，再 force push"
        },
        {
          "text": "git revert 生成一个反向提交，再正常 push"
        }
      ],
      "answer": 3,
      "explain": "共享历史不要 force push。git revert 生成一个新的反向提交，保留历史且对所有人安全；reset + force 会重写远端，amend 旧提交也会分叉。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-2-09",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "共享分支上撤销一次错误提交 · 变式 9",
      "prompt": "错误提交已经 push 到共享的 main，团队其他人可能已经拉取。最稳妥的撤销方式是？",
      "options": [
        {
          "text": "git revert 生成一个反向提交，再正常 push"
        },
        {
          "text": "git reset --hard 到上一个提交，再 force push"
        },
        {
          "text": "直接改文件再 amend 那个旧提交"
        },
        {
          "text": "删除 .git 目录重新 clone"
        }
      ],
      "answer": 0,
      "explain": "共享历史不要 force push。git revert 生成一个新的反向提交，保留历史且对所有人安全；reset + force 会重写远端，amend 旧提交也会分叉。"
    },
    {
      "id": "z146-fs-foundation-choice-foundation-choice-2-10",
      "subject": "foundation",
      "type": "choice",
      "points": 0.1,
      "title": "共享分支上撤销一次错误提交 · 变式 10",
      "prompt": "错误提交已经 push 到共享的 main，团队其他人可能已经拉取。最稳妥的撤销方式是？",
      "options": [
        {
          "text": "直接改文件再 amend 那个旧提交"
        },
        {
          "text": "git revert 生成一个反向提交，再正常 push"
        },
        {
          "text": "删除 .git 目录重新 clone"
        },
        {
          "text": "git reset --hard 到上一个提交，再 force push"
        }
      ],
      "answer": 1,
      "explain": "共享历史不要 force push。git revert 生成一个新的反向提交，保留历史且对所有人安全；reset + force 会重写远端，amend 旧提交也会分叉。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-01",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "先确认当前分支和工作区状态 · 变式 1",
      "prompt": "你刚接手一个仓库，准备切换分支前，想先确认当前分支、工作区有没有未提交的改动。哪条命令最直接？",
      "options": [
        {
          "text": "查看最近三次提交",
          "code": "git log --oneline -3"
        },
        {
          "text": "查看所有远端仓库",
          "code": "git remote -v"
        },
        {
          "text": "显示当前分支与工作区状态",
          "code": "git status"
        },
        {
          "text": "查看所有分支的最后提交",
          "code": "git branch -vv"
        }
      ],
      "answer": 2,
      "explain": "git status 会显示当前分支、已暂存、未暂存和未跟踪文件；git log、git remote、git branch -vv 都不直接展示工作区的 dirty 状态。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-02",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "先确认当前分支和工作区状态 · 变式 2",
      "prompt": "你刚接手一个仓库，准备切换分支前，想先确认当前分支、工作区有没有未提交的改动。哪条命令最直接？",
      "options": [
        {
          "text": "查看最近三次提交",
          "code": "git log --oneline -3"
        },
        {
          "text": "查看所有分支的最后提交",
          "code": "git branch -vv"
        },
        {
          "text": "查看所有远端仓库",
          "code": "git remote -v"
        },
        {
          "text": "显示当前分支与工作区状态",
          "code": "git status"
        }
      ],
      "answer": 3,
      "explain": "git status 会显示当前分支、已暂存、未暂存和未跟踪文件；git log、git remote、git branch -vv 都不直接展示工作区的 dirty 状态。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-03",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "先确认当前分支和工作区状态 · 变式 3",
      "prompt": "你刚接手一个仓库，准备切换分支前，想先确认当前分支、工作区有没有未提交的改动。哪条命令最直接？",
      "options": [
        {
          "text": "显示当前分支与工作区状态",
          "code": "git status"
        },
        {
          "text": "查看所有分支的最后提交",
          "code": "git branch -vv"
        },
        {
          "text": "查看最近三次提交",
          "code": "git log --oneline -3"
        },
        {
          "text": "查看所有远端仓库",
          "code": "git remote -v"
        }
      ],
      "answer": 0,
      "explain": "git status 会显示当前分支、已暂存、未暂存和未跟踪文件；git log、git remote、git branch -vv 都不直接展示工作区的 dirty 状态。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-04",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "先确认当前分支和工作区状态 · 变式 4",
      "prompt": "你刚接手一个仓库，准备切换分支前，想先确认当前分支、工作区有没有未提交的改动。哪条命令最直接？",
      "options": [
        {
          "text": "显示当前分支与工作区状态",
          "code": "git status"
        },
        {
          "text": "查看所有分支的最后提交",
          "code": "git branch -vv"
        },
        {
          "text": "查看最近三次提交",
          "code": "git log --oneline -3"
        },
        {
          "text": "查看所有远端仓库",
          "code": "git remote -v"
        }
      ],
      "answer": 0,
      "explain": "git status 会显示当前分支、已暂存、未暂存和未跟踪文件；git log、git remote、git branch -vv 都不直接展示工作区的 dirty 状态。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-05",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "先确认当前分支和工作区状态 · 变式 5",
      "prompt": "你刚接手一个仓库，准备切换分支前，想先确认当前分支、工作区有没有未提交的改动。哪条命令最直接？",
      "options": [
        {
          "text": "查看最近三次提交",
          "code": "git log --oneline -3"
        },
        {
          "text": "查看所有分支的最后提交",
          "code": "git branch -vv"
        },
        {
          "text": "查看所有远端仓库",
          "code": "git remote -v"
        },
        {
          "text": "显示当前分支与工作区状态",
          "code": "git status"
        }
      ],
      "answer": 3,
      "explain": "git status 会显示当前分支、已暂存、未暂存和未跟踪文件；git log、git remote、git branch -vv 都不直接展示工作区的 dirty 状态。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-06",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "先确认当前分支和工作区状态 · 变式 6",
      "prompt": "你刚接手一个仓库，准备切换分支前，想先确认当前分支、工作区有没有未提交的改动。哪条命令最直接？",
      "options": [
        {
          "text": "查看所有远端仓库",
          "code": "git remote -v"
        },
        {
          "text": "查看最近三次提交",
          "code": "git log --oneline -3"
        },
        {
          "text": "查看所有分支的最后提交",
          "code": "git branch -vv"
        },
        {
          "text": "显示当前分支与工作区状态",
          "code": "git status"
        }
      ],
      "answer": 3,
      "explain": "git status 会显示当前分支、已暂存、未暂存和未跟踪文件；git log、git remote、git branch -vv 都不直接展示工作区的 dirty 状态。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-07",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "先确认当前分支和工作区状态 · 变式 7",
      "prompt": "你刚接手一个仓库，准备切换分支前，想先确认当前分支、工作区有没有未提交的改动。哪条命令最直接？",
      "options": [
        {
          "text": "查看最近三次提交",
          "code": "git log --oneline -3"
        },
        {
          "text": "显示当前分支与工作区状态",
          "code": "git status"
        },
        {
          "text": "查看所有分支的最后提交",
          "code": "git branch -vv"
        },
        {
          "text": "查看所有远端仓库",
          "code": "git remote -v"
        }
      ],
      "answer": 1,
      "explain": "git status 会显示当前分支、已暂存、未暂存和未跟踪文件；git log、git remote、git branch -vv 都不直接展示工作区的 dirty 状态。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-08",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "先确认当前分支和工作区状态 · 变式 8",
      "prompt": "你刚接手一个仓库，准备切换分支前，想先确认当前分支、工作区有没有未提交的改动。哪条命令最直接？",
      "options": [
        {
          "text": "查看所有分支的最后提交",
          "code": "git branch -vv"
        },
        {
          "text": "显示当前分支与工作区状态",
          "code": "git status"
        },
        {
          "text": "查看最近三次提交",
          "code": "git log --oneline -3"
        },
        {
          "text": "查看所有远端仓库",
          "code": "git remote -v"
        }
      ],
      "answer": 1,
      "explain": "git status 会显示当前分支、已暂存、未暂存和未跟踪文件；git log、git remote、git branch -vv 都不直接展示工作区的 dirty 状态。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-09",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "先确认当前分支和工作区状态 · 变式 9",
      "prompt": "你刚接手一个仓库，准备切换分支前，想先确认当前分支、工作区有没有未提交的改动。哪条命令最直接？",
      "options": [
        {
          "text": "显示当前分支与工作区状态",
          "code": "git status"
        },
        {
          "text": "查看所有分支的最后提交",
          "code": "git branch -vv"
        },
        {
          "text": "查看最近三次提交",
          "code": "git log --oneline -3"
        },
        {
          "text": "查看所有远端仓库",
          "code": "git remote -v"
        }
      ],
      "answer": 0,
      "explain": "git status 会显示当前分支、已暂存、未暂存和未跟踪文件；git log、git remote、git branch -vv 都不直接展示工作区的 dirty 状态。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-10",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "先确认当前分支和工作区状态 · 变式 10",
      "prompt": "你刚接手一个仓库，准备切换分支前，想先确认当前分支、工作区有没有未提交的改动。哪条命令最直接？",
      "options": [
        {
          "text": "查看所有远端仓库",
          "code": "git remote -v"
        },
        {
          "text": "查看所有分支的最后提交",
          "code": "git branch -vv"
        },
        {
          "text": "查看最近三次提交",
          "code": "git log --oneline -3"
        },
        {
          "text": "显示当前分支与工作区状态",
          "code": "git status"
        }
      ],
      "answer": 3,
      "explain": "git status 会显示当前分支、已暂存、未暂存和未跟踪文件；git log、git remote、git branch -vv 都不直接展示工作区的 dirty 状态。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-2-01",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "只看已暂存的改动 · 变式 1",
      "prompt": "你已经 git add 了一部分文件，想在提交前只看“已暂存”的 diff，选哪条命令？",
      "options": [
        {
          "text": "查看未跟踪文件",
          "code": "git ls-files --others"
        },
        {
          "text": "查看提交历史",
          "code": "git log --oneline -5"
        },
        {
          "text": "只看已暂存改动",
          "code": "git diff --staged"
        },
        {
          "text": "查看工作区全部改动",
          "code": "git diff"
        }
      ],
      "answer": 2,
      "explain": "git diff 默认只显示未暂存改动；--staged（同 --cached）显示 index 与 HEAD 的差异，正好是下次提交的内容。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-2-02",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "只看已暂存的改动 · 变式 2",
      "prompt": "你已经 git add 了一部分文件，想在提交前只看“已暂存”的 diff，选哪条命令？",
      "options": [
        {
          "text": "查看未跟踪文件",
          "code": "git ls-files --others"
        },
        {
          "text": "查看工作区全部改动",
          "code": "git diff"
        },
        {
          "text": "查看提交历史",
          "code": "git log --oneline -5"
        },
        {
          "text": "只看已暂存改动",
          "code": "git diff --staged"
        }
      ],
      "answer": 3,
      "explain": "git diff 默认只显示未暂存改动；--staged（同 --cached）显示 index 与 HEAD 的差异，正好是下次提交的内容。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-2-03",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "只看已暂存的改动 · 变式 3",
      "prompt": "你已经 git add 了一部分文件，想在提交前只看“已暂存”的 diff，选哪条命令？",
      "options": [
        {
          "text": "只看已暂存改动",
          "code": "git diff --staged"
        },
        {
          "text": "查看提交历史",
          "code": "git log --oneline -5"
        },
        {
          "text": "查看未跟踪文件",
          "code": "git ls-files --others"
        },
        {
          "text": "查看工作区全部改动",
          "code": "git diff"
        }
      ],
      "answer": 0,
      "explain": "git diff 默认只显示未暂存改动；--staged（同 --cached）显示 index 与 HEAD 的差异，正好是下次提交的内容。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-2-04",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "只看已暂存的改动 · 变式 4",
      "prompt": "你已经 git add 了一部分文件，想在提交前只看“已暂存”的 diff，选哪条命令？",
      "options": [
        {
          "text": "查看工作区全部改动",
          "code": "git diff"
        },
        {
          "text": "查看提交历史",
          "code": "git log --oneline -5"
        },
        {
          "text": "查看未跟踪文件",
          "code": "git ls-files --others"
        },
        {
          "text": "只看已暂存改动",
          "code": "git diff --staged"
        }
      ],
      "answer": 3,
      "explain": "git diff 默认只显示未暂存改动；--staged（同 --cached）显示 index 与 HEAD 的差异，正好是下次提交的内容。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-2-05",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "只看已暂存的改动 · 变式 5",
      "prompt": "你已经 git add 了一部分文件，想在提交前只看“已暂存”的 diff，选哪条命令？",
      "options": [
        {
          "text": "只看已暂存改动",
          "code": "git diff --staged"
        },
        {
          "text": "查看工作区全部改动",
          "code": "git diff"
        },
        {
          "text": "查看提交历史",
          "code": "git log --oneline -5"
        },
        {
          "text": "查看未跟踪文件",
          "code": "git ls-files --others"
        }
      ],
      "answer": 0,
      "explain": "git diff 默认只显示未暂存改动；--staged（同 --cached）显示 index 与 HEAD 的差异，正好是下次提交的内容。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-2-06",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "只看已暂存的改动 · 变式 6",
      "prompt": "你已经 git add 了一部分文件，想在提交前只看“已暂存”的 diff，选哪条命令？",
      "options": [
        {
          "text": "只看已暂存改动",
          "code": "git diff --staged"
        },
        {
          "text": "查看工作区全部改动",
          "code": "git diff"
        },
        {
          "text": "查看提交历史",
          "code": "git log --oneline -5"
        },
        {
          "text": "查看未跟踪文件",
          "code": "git ls-files --others"
        }
      ],
      "answer": 0,
      "explain": "git diff 默认只显示未暂存改动；--staged（同 --cached）显示 index 与 HEAD 的差异，正好是下次提交的内容。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-2-07",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "只看已暂存的改动 · 变式 7",
      "prompt": "你已经 git add 了一部分文件，想在提交前只看“已暂存”的 diff，选哪条命令？",
      "options": [
        {
          "text": "查看提交历史",
          "code": "git log --oneline -5"
        },
        {
          "text": "查看工作区全部改动",
          "code": "git diff"
        },
        {
          "text": "查看未跟踪文件",
          "code": "git ls-files --others"
        },
        {
          "text": "只看已暂存改动",
          "code": "git diff --staged"
        }
      ],
      "answer": 3,
      "explain": "git diff 默认只显示未暂存改动；--staged（同 --cached）显示 index 与 HEAD 的差异，正好是下次提交的内容。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-2-08",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "只看已暂存的改动 · 变式 8",
      "prompt": "你已经 git add 了一部分文件，想在提交前只看“已暂存”的 diff，选哪条命令？",
      "options": [
        {
          "text": "只看已暂存改动",
          "code": "git diff --staged"
        },
        {
          "text": "查看未跟踪文件",
          "code": "git ls-files --others"
        },
        {
          "text": "查看提交历史",
          "code": "git log --oneline -5"
        },
        {
          "text": "查看工作区全部改动",
          "code": "git diff"
        }
      ],
      "answer": 0,
      "explain": "git diff 默认只显示未暂存改动；--staged（同 --cached）显示 index 与 HEAD 的差异，正好是下次提交的内容。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-2-09",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "只看已暂存的改动 · 变式 9",
      "prompt": "你已经 git add 了一部分文件，想在提交前只看“已暂存”的 diff，选哪条命令？",
      "options": [
        {
          "text": "只看已暂存改动",
          "code": "git diff --staged"
        },
        {
          "text": "查看未跟踪文件",
          "code": "git ls-files --others"
        },
        {
          "text": "查看工作区全部改动",
          "code": "git diff"
        },
        {
          "text": "查看提交历史",
          "code": "git log --oneline -5"
        }
      ],
      "answer": 0,
      "explain": "git diff 默认只显示未暂存改动；--staged（同 --cached）显示 index 与 HEAD 的差异，正好是下次提交的内容。"
    },
    {
      "id": "z146-fs-foundation-command-foundation-command-2-10",
      "subject": "foundation",
      "type": "command",
      "points": 0.1,
      "title": "只看已暂存的改动 · 变式 10",
      "prompt": "你已经 git add 了一部分文件，想在提交前只看“已暂存”的 diff，选哪条命令？",
      "options": [
        {
          "text": "查看未跟踪文件",
          "code": "git ls-files --others"
        },
        {
          "text": "查看工作区全部改动",
          "code": "git diff"
        },
        {
          "text": "只看已暂存改动",
          "code": "git diff --staged"
        },
        {
          "text": "查看提交历史",
          "code": "git log --oneline -5"
        }
      ],
      "answer": 2,
      "explain": "git diff 默认只显示未暂存改动；--staged（同 --cached）显示 index 与 HEAD 的差异，正好是下次提交的内容。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-01",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 1",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        }
      ],
      "answer": 1,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-02",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 2",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        }
      ],
      "answer": 3,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-03",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 3",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        }
      ],
      "answer": 3,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-04",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 4",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        }
      ],
      "answer": 3,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-05",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 5",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        }
      ],
      "answer": 3,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-06",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 6",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        }
      ],
      "answer": 1,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-07",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 7",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        }
      ],
      "answer": 2,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-08",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 8",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        }
      ],
      "answer": 2,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-09",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 9",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        }
      ],
      "answer": 2,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-10",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 10",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        }
      ],
      "answer": 2,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-11",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 11",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        }
      ],
      "answer": 2,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-12",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 12",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        }
      ],
      "answer": 2,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-13",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 13",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        }
      ],
      "answer": 2,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-14",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 14",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        }
      ],
      "answer": 0,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-15",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 15",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        }
      ],
      "answer": 1,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-16",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 16",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        }
      ],
      "answer": 2,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-17",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 17",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        }
      ],
      "answer": 0,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-18",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 18",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        }
      ],
      "answer": 3,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-19",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 19",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        }
      ],
      "answer": 1,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-20",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 20",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        }
      ],
      "answer": 1,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-21",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 21",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        }
      ],
      "answer": 3,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-22",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 22",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        }
      ],
      "answer": 1,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-23",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 23",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        }
      ],
      "answer": 0,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-24",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 24",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        }
      ],
      "answer": 1,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-25",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 25",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        }
      ],
      "answer": 1,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-26",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 26",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        }
      ],
      "answer": 1,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-27",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 27",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        }
      ],
      "answer": 1,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-28",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 28",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        }
      ],
      "answer": 2,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-29",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 29",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        },
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        }
      ],
      "answer": 3,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-30",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": "脚本为什么不能执行？ · 变式 30",
      "prompt": "新拉下来的脚本直接执行时报 permission denied。要在不扩大权限的前提下修复，选哪个补丁？",
      "code": "$ ./scripts/deploy.sh\nzsh: permission denied: ./scripts/deploy.sh",
      "options": [
        {
          "text": "用 source 在当前 shell 里执行",
          "code": "source scripts/deploy.sh"
        },
        {
          "text": "只给这个脚本加执行位",
          "code": "chmod +x scripts/deploy.sh"
        },
        {
          "text": "把整个脚本目录放开到所有人可读写执行",
          "code": "chmod -R 777 scripts"
        },
        {
          "text": "删掉脚本目录重来",
          "code": "sudo rm -rf scripts"
        }
      ],
      "answer": 1,
      "explain": "报错是缺少执行位，不是文件不存在。chmod +x 是最小修复；777 扩大了权限面，source 会改变执行语义，删除目录更不能解决问题。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-01",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 1",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        }
      ],
      "answer": 0,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-02",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 2",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        }
      ],
      "answer": 0,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-03",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 3",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-04",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 4",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-05",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 5",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        }
      ],
      "answer": 0,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-06",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 6",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        }
      ],
      "answer": 1,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-07",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 7",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        }
      ],
      "answer": 0,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-08",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 8",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-09",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 9",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-10",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 10",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-11",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 11",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        }
      ],
      "answer": 3,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-12",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 12",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-13",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 13",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        }
      ],
      "answer": 3,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-14",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 14",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-15",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 15",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        }
      ],
      "answer": 1,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-16",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 16",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        }
      ],
      "answer": 0,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-17",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 17",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        }
      ],
      "answer": 3,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-18",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 18",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        }
      ],
      "answer": 3,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-19",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 19",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        }
      ],
      "answer": 0,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-20",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 20",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-21",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 21",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-22",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 22",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        }
      ],
      "answer": 0,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-23",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 23",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-24",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 24",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-25",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 25",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        }
      ],
      "answer": 1,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-26",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 26",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-27",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 27",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-28",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 28",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        }
      ],
      "answer": 1,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-29",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 29",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        }
      ],
      "answer": 2,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-foundation-debug-foundation-debug-2-30",
      "subject": "foundation",
      "type": "debug",
      "points": 0.1,
      "title": ".gitignore 为什么不生效？ · 变式 30",
      "prompt": ".env 已经被提交过，后来才加进 .gitignore，仍然出现在 git status。正确修法是？",
      "code": "$ git status\nmodified: .env\n$ cat .gitignore\n.env",
      "options": [
        {
          "text": "删除本地 .env 文件",
          "code": "rm .env"
        },
        {
          "text": "从索引移除但保留本地文件",
          "code": "git rm --cached .env"
        },
        {
          "text": "强制添加 .env",
          "code": "git add -f .env"
        },
        {
          "text": "把 .gitignore 也删掉",
          "code": "rm .gitignore"
        }
      ],
      "answer": 1,
      "explain": ".gitignore 只影响未跟踪文件。已经被 Git 跟踪的文件要先 git rm --cached 移出索引，保留工作区文件，再提交删除记录，之后 ignore 才会生效。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-01",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "Connection refused 先查什么？ · 变式 1",
      "prompt": "浏览器访问 http://localhost:3000 返回 ERR_CONNECTION_REFUSED，最先应该确认什么？",
      "options": [
        {
          "text": "CDN 是否命中缓存"
        },
        {
          "text": "localhost 是否需要备案"
        },
        {
          "text": "本机 3000 端口是否有进程在监听",
          "code": "lsof -i :3000"
        },
        {
          "text": "TLS 证书是否过期",
          "code": "openssl s_client -connect localhost:3000"
        }
      ],
      "answer": 2,
      "explain": "Connection refused 表示 TCP 连接被拒绝，最常见原因是服务没起或没监听这个端口。localhost 不走备案和 CDN；TLS 握手还没开始，HTTPS 也不是当前协议。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-02",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "Connection refused 先查什么？ · 变式 2",
      "prompt": "浏览器访问 http://localhost:3000 返回 ERR_CONNECTION_REFUSED，最先应该确认什么？",
      "options": [
        {
          "text": "CDN 是否命中缓存"
        },
        {
          "text": "localhost 是否需要备案"
        },
        {
          "text": "本机 3000 端口是否有进程在监听",
          "code": "lsof -i :3000"
        },
        {
          "text": "TLS 证书是否过期",
          "code": "openssl s_client -connect localhost:3000"
        }
      ],
      "answer": 2,
      "explain": "Connection refused 表示 TCP 连接被拒绝，最常见原因是服务没起或没监听这个端口。localhost 不走备案和 CDN；TLS 握手还没开始，HTTPS 也不是当前协议。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-03",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "Connection refused 先查什么？ · 变式 3",
      "prompt": "浏览器访问 http://localhost:3000 返回 ERR_CONNECTION_REFUSED，最先应该确认什么？",
      "options": [
        {
          "text": "本机 3000 端口是否有进程在监听",
          "code": "lsof -i :3000"
        },
        {
          "text": "localhost 是否需要备案"
        },
        {
          "text": "TLS 证书是否过期",
          "code": "openssl s_client -connect localhost:3000"
        },
        {
          "text": "CDN 是否命中缓存"
        }
      ],
      "answer": 0,
      "explain": "Connection refused 表示 TCP 连接被拒绝，最常见原因是服务没起或没监听这个端口。localhost 不走备案和 CDN；TLS 握手还没开始，HTTPS 也不是当前协议。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-04",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "Connection refused 先查什么？ · 变式 4",
      "prompt": "浏览器访问 http://localhost:3000 返回 ERR_CONNECTION_REFUSED，最先应该确认什么？",
      "options": [
        {
          "text": "TLS 证书是否过期",
          "code": "openssl s_client -connect localhost:3000"
        },
        {
          "text": "CDN 是否命中缓存"
        },
        {
          "text": "本机 3000 端口是否有进程在监听",
          "code": "lsof -i :3000"
        },
        {
          "text": "localhost 是否需要备案"
        }
      ],
      "answer": 2,
      "explain": "Connection refused 表示 TCP 连接被拒绝，最常见原因是服务没起或没监听这个端口。localhost 不走备案和 CDN；TLS 握手还没开始，HTTPS 也不是当前协议。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-05",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "Connection refused 先查什么？ · 变式 5",
      "prompt": "浏览器访问 http://localhost:3000 返回 ERR_CONNECTION_REFUSED，最先应该确认什么？",
      "options": [
        {
          "text": "TLS 证书是否过期",
          "code": "openssl s_client -connect localhost:3000"
        },
        {
          "text": "CDN 是否命中缓存"
        },
        {
          "text": "localhost 是否需要备案"
        },
        {
          "text": "本机 3000 端口是否有进程在监听",
          "code": "lsof -i :3000"
        }
      ],
      "answer": 3,
      "explain": "Connection refused 表示 TCP 连接被拒绝，最常见原因是服务没起或没监听这个端口。localhost 不走备案和 CDN；TLS 握手还没开始，HTTPS 也不是当前协议。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-06",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "Connection refused 先查什么？ · 变式 6",
      "prompt": "浏览器访问 http://localhost:3000 返回 ERR_CONNECTION_REFUSED，最先应该确认什么？",
      "options": [
        {
          "text": "TLS 证书是否过期",
          "code": "openssl s_client -connect localhost:3000"
        },
        {
          "text": "本机 3000 端口是否有进程在监听",
          "code": "lsof -i :3000"
        },
        {
          "text": "localhost 是否需要备案"
        },
        {
          "text": "CDN 是否命中缓存"
        }
      ],
      "answer": 1,
      "explain": "Connection refused 表示 TCP 连接被拒绝，最常见原因是服务没起或没监听这个端口。localhost 不走备案和 CDN；TLS 握手还没开始，HTTPS 也不是当前协议。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-07",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "Connection refused 先查什么？ · 变式 7",
      "prompt": "浏览器访问 http://localhost:3000 返回 ERR_CONNECTION_REFUSED，最先应该确认什么？",
      "options": [
        {
          "text": "localhost 是否需要备案"
        },
        {
          "text": "TLS 证书是否过期",
          "code": "openssl s_client -connect localhost:3000"
        },
        {
          "text": "本机 3000 端口是否有进程在监听",
          "code": "lsof -i :3000"
        },
        {
          "text": "CDN 是否命中缓存"
        }
      ],
      "answer": 2,
      "explain": "Connection refused 表示 TCP 连接被拒绝，最常见原因是服务没起或没监听这个端口。localhost 不走备案和 CDN；TLS 握手还没开始，HTTPS 也不是当前协议。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-08",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "Connection refused 先查什么？ · 变式 8",
      "prompt": "浏览器访问 http://localhost:3000 返回 ERR_CONNECTION_REFUSED，最先应该确认什么？",
      "options": [
        {
          "text": "TLS 证书是否过期",
          "code": "openssl s_client -connect localhost:3000"
        },
        {
          "text": "本机 3000 端口是否有进程在监听",
          "code": "lsof -i :3000"
        },
        {
          "text": "CDN 是否命中缓存"
        },
        {
          "text": "localhost 是否需要备案"
        }
      ],
      "answer": 1,
      "explain": "Connection refused 表示 TCP 连接被拒绝，最常见原因是服务没起或没监听这个端口。localhost 不走备案和 CDN；TLS 握手还没开始，HTTPS 也不是当前协议。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-09",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "Connection refused 先查什么？ · 变式 9",
      "prompt": "浏览器访问 http://localhost:3000 返回 ERR_CONNECTION_REFUSED，最先应该确认什么？",
      "options": [
        {
          "text": "TLS 证书是否过期",
          "code": "openssl s_client -connect localhost:3000"
        },
        {
          "text": "本机 3000 端口是否有进程在监听",
          "code": "lsof -i :3000"
        },
        {
          "text": "CDN 是否命中缓存"
        },
        {
          "text": "localhost 是否需要备案"
        }
      ],
      "answer": 1,
      "explain": "Connection refused 表示 TCP 连接被拒绝，最常见原因是服务没起或没监听这个端口。localhost 不走备案和 CDN；TLS 握手还没开始，HTTPS 也不是当前协议。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-10",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "Connection refused 先查什么？ · 变式 10",
      "prompt": "浏览器访问 http://localhost:3000 返回 ERR_CONNECTION_REFUSED，最先应该确认什么？",
      "options": [
        {
          "text": "TLS 证书是否过期",
          "code": "openssl s_client -connect localhost:3000"
        },
        {
          "text": "CDN 是否命中缓存"
        },
        {
          "text": "本机 3000 端口是否有进程在监听",
          "code": "lsof -i :3000"
        },
        {
          "text": "localhost 是否需要备案"
        }
      ],
      "answer": 2,
      "explain": "Connection refused 表示 TCP 连接被拒绝，最常见原因是服务没起或没监听这个端口。localhost 不走备案和 CDN；TLS 握手还没开始，HTTPS 也不是当前协议。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-2-01",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "域名解析失败还是连接被拒？ · 变式 1",
      "prompt": "浏览器报 getaddrinfo ENOTFOUND api.example.com。最可能的原因层级是？",
      "options": [
        {
          "text": "TCP 端口没有进程监听"
        },
        {
          "text": "DNS 解析没有拿到地址"
        },
        {
          "text": "HTTP 返回 500"
        },
        {
          "text": "TLS 证书过期"
        }
      ],
      "answer": 1,
      "explain": "ENOTFOUND 是解析阶段失败，说明域名没有解析到 IP；connection refused 才是连到了主机但端口拒绝。证书和 500 都发生在更后面的阶段。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-2-02",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "域名解析失败还是连接被拒？ · 变式 2",
      "prompt": "浏览器报 getaddrinfo ENOTFOUND api.example.com。最可能的原因层级是？",
      "options": [
        {
          "text": "HTTP 返回 500"
        },
        {
          "text": "TLS 证书过期"
        },
        {
          "text": "TCP 端口没有进程监听"
        },
        {
          "text": "DNS 解析没有拿到地址"
        }
      ],
      "answer": 3,
      "explain": "ENOTFOUND 是解析阶段失败，说明域名没有解析到 IP；connection refused 才是连到了主机但端口拒绝。证书和 500 都发生在更后面的阶段。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-2-03",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "域名解析失败还是连接被拒？ · 变式 3",
      "prompt": "浏览器报 getaddrinfo ENOTFOUND api.example.com。最可能的原因层级是？",
      "options": [
        {
          "text": "TCP 端口没有进程监听"
        },
        {
          "text": "HTTP 返回 500"
        },
        {
          "text": "TLS 证书过期"
        },
        {
          "text": "DNS 解析没有拿到地址"
        }
      ],
      "answer": 3,
      "explain": "ENOTFOUND 是解析阶段失败，说明域名没有解析到 IP；connection refused 才是连到了主机但端口拒绝。证书和 500 都发生在更后面的阶段。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-2-04",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "域名解析失败还是连接被拒？ · 变式 4",
      "prompt": "浏览器报 getaddrinfo ENOTFOUND api.example.com。最可能的原因层级是？",
      "options": [
        {
          "text": "TCP 端口没有进程监听"
        },
        {
          "text": "TLS 证书过期"
        },
        {
          "text": "HTTP 返回 500"
        },
        {
          "text": "DNS 解析没有拿到地址"
        }
      ],
      "answer": 3,
      "explain": "ENOTFOUND 是解析阶段失败，说明域名没有解析到 IP；connection refused 才是连到了主机但端口拒绝。证书和 500 都发生在更后面的阶段。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-2-05",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "域名解析失败还是连接被拒？ · 变式 5",
      "prompt": "浏览器报 getaddrinfo ENOTFOUND api.example.com。最可能的原因层级是？",
      "options": [
        {
          "text": "TCP 端口没有进程监听"
        },
        {
          "text": "HTTP 返回 500"
        },
        {
          "text": "TLS 证书过期"
        },
        {
          "text": "DNS 解析没有拿到地址"
        }
      ],
      "answer": 3,
      "explain": "ENOTFOUND 是解析阶段失败，说明域名没有解析到 IP；connection refused 才是连到了主机但端口拒绝。证书和 500 都发生在更后面的阶段。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-2-06",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "域名解析失败还是连接被拒？ · 变式 6",
      "prompt": "浏览器报 getaddrinfo ENOTFOUND api.example.com。最可能的原因层级是？",
      "options": [
        {
          "text": "HTTP 返回 500"
        },
        {
          "text": "DNS 解析没有拿到地址"
        },
        {
          "text": "TLS 证书过期"
        },
        {
          "text": "TCP 端口没有进程监听"
        }
      ],
      "answer": 1,
      "explain": "ENOTFOUND 是解析阶段失败，说明域名没有解析到 IP；connection refused 才是连到了主机但端口拒绝。证书和 500 都发生在更后面的阶段。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-2-07",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "域名解析失败还是连接被拒？ · 变式 7",
      "prompt": "浏览器报 getaddrinfo ENOTFOUND api.example.com。最可能的原因层级是？",
      "options": [
        {
          "text": "TCP 端口没有进程监听"
        },
        {
          "text": "TLS 证书过期"
        },
        {
          "text": "DNS 解析没有拿到地址"
        },
        {
          "text": "HTTP 返回 500"
        }
      ],
      "answer": 2,
      "explain": "ENOTFOUND 是解析阶段失败，说明域名没有解析到 IP；connection refused 才是连到了主机但端口拒绝。证书和 500 都发生在更后面的阶段。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-2-08",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "域名解析失败还是连接被拒？ · 变式 8",
      "prompt": "浏览器报 getaddrinfo ENOTFOUND api.example.com。最可能的原因层级是？",
      "options": [
        {
          "text": "TLS 证书过期"
        },
        {
          "text": "HTTP 返回 500"
        },
        {
          "text": "DNS 解析没有拿到地址"
        },
        {
          "text": "TCP 端口没有进程监听"
        }
      ],
      "answer": 2,
      "explain": "ENOTFOUND 是解析阶段失败，说明域名没有解析到 IP；connection refused 才是连到了主机但端口拒绝。证书和 500 都发生在更后面的阶段。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-2-09",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "域名解析失败还是连接被拒？ · 变式 9",
      "prompt": "浏览器报 getaddrinfo ENOTFOUND api.example.com。最可能的原因层级是？",
      "options": [
        {
          "text": "TCP 端口没有进程监听"
        },
        {
          "text": "TLS 证书过期"
        },
        {
          "text": "DNS 解析没有拿到地址"
        },
        {
          "text": "HTTP 返回 500"
        }
      ],
      "answer": 2,
      "explain": "ENOTFOUND 是解析阶段失败，说明域名没有解析到 IP；connection refused 才是连到了主机但端口拒绝。证书和 500 都发生在更后面的阶段。"
    },
    {
      "id": "z146-fs-network-choice-network-choice-2-10",
      "subject": "network",
      "type": "choice",
      "points": 0.1,
      "title": "域名解析失败还是连接被拒？ · 变式 10",
      "prompt": "浏览器报 getaddrinfo ENOTFOUND api.example.com。最可能的原因层级是？",
      "options": [
        {
          "text": "HTTP 返回 500"
        },
        {
          "text": "TLS 证书过期"
        },
        {
          "text": "DNS 解析没有拿到地址"
        },
        {
          "text": "TCP 端口没有进程监听"
        }
      ],
      "answer": 2,
      "explain": "ENOTFOUND 是解析阶段失败，说明域名没有解析到 IP；connection refused 才是连到了主机但端口拒绝。证书和 500 都发生在更后面的阶段。"
    },
    {
      "id": "z146-fs-network-command-network-command-01",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "先定位 3000 端口的占用进程 · 变式 1",
      "prompt": "本地服务报连接被拒绝，想确认 3000 端口到底有没有进程监听，应该先执行哪条？",
      "options": [
        {
          "text": "查看到 localhost 的路由",
          "code": "traceroute localhost"
        },
        {
          "text": "查询 localhost 的 DNS 记录",
          "code": "dig localhost"
        },
        {
          "text": "查看 3000 端口占用进程",
          "code": "lsof -i :3000"
        },
        {
          "text": "请求 HTTPS 响应头",
          "code": "curl -I https://localhost:3000"
        }
      ],
      "answer": 2,
      "explain": "lsof -i :3000 会列出占用该端口的进程和 PID；dig 查 DNS，traceroute 查路由，curl -I 只能看到 HTTP 层结果，不能确认本机谁在监听。",
      "code": "$ curl -I http://localhost:3000\ncurl: (7) Failed to connect to localhost port 3000"
    },
    {
      "id": "z146-fs-network-command-network-command-02",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "先定位 3000 端口的占用进程 · 变式 2",
      "prompt": "本地服务报连接被拒绝，想确认 3000 端口到底有没有进程监听，应该先执行哪条？",
      "options": [
        {
          "text": "查看到 localhost 的路由",
          "code": "traceroute localhost"
        },
        {
          "text": "查看 3000 端口占用进程",
          "code": "lsof -i :3000"
        },
        {
          "text": "请求 HTTPS 响应头",
          "code": "curl -I https://localhost:3000"
        },
        {
          "text": "查询 localhost 的 DNS 记录",
          "code": "dig localhost"
        }
      ],
      "answer": 1,
      "explain": "lsof -i :3000 会列出占用该端口的进程和 PID；dig 查 DNS，traceroute 查路由，curl -I 只能看到 HTTP 层结果，不能确认本机谁在监听。",
      "code": "$ curl -I http://localhost:3000\ncurl: (7) Failed to connect to localhost port 3000"
    },
    {
      "id": "z146-fs-network-command-network-command-03",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "先定位 3000 端口的占用进程 · 变式 3",
      "prompt": "本地服务报连接被拒绝，想确认 3000 端口到底有没有进程监听，应该先执行哪条？",
      "options": [
        {
          "text": "查询 localhost 的 DNS 记录",
          "code": "dig localhost"
        },
        {
          "text": "请求 HTTPS 响应头",
          "code": "curl -I https://localhost:3000"
        },
        {
          "text": "查看 3000 端口占用进程",
          "code": "lsof -i :3000"
        },
        {
          "text": "查看到 localhost 的路由",
          "code": "traceroute localhost"
        }
      ],
      "answer": 2,
      "explain": "lsof -i :3000 会列出占用该端口的进程和 PID；dig 查 DNS，traceroute 查路由，curl -I 只能看到 HTTP 层结果，不能确认本机谁在监听。",
      "code": "$ curl -I http://localhost:3000\ncurl: (7) Failed to connect to localhost port 3000"
    },
    {
      "id": "z146-fs-network-command-network-command-04",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "先定位 3000 端口的占用进程 · 变式 4",
      "prompt": "本地服务报连接被拒绝，想确认 3000 端口到底有没有进程监听，应该先执行哪条？",
      "options": [
        {
          "text": "查看 3000 端口占用进程",
          "code": "lsof -i :3000"
        },
        {
          "text": "请求 HTTPS 响应头",
          "code": "curl -I https://localhost:3000"
        },
        {
          "text": "查看到 localhost 的路由",
          "code": "traceroute localhost"
        },
        {
          "text": "查询 localhost 的 DNS 记录",
          "code": "dig localhost"
        }
      ],
      "answer": 0,
      "explain": "lsof -i :3000 会列出占用该端口的进程和 PID；dig 查 DNS，traceroute 查路由，curl -I 只能看到 HTTP 层结果，不能确认本机谁在监听。",
      "code": "$ curl -I http://localhost:3000\ncurl: (7) Failed to connect to localhost port 3000"
    },
    {
      "id": "z146-fs-network-command-network-command-05",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "先定位 3000 端口的占用进程 · 变式 5",
      "prompt": "本地服务报连接被拒绝，想确认 3000 端口到底有没有进程监听，应该先执行哪条？",
      "options": [
        {
          "text": "请求 HTTPS 响应头",
          "code": "curl -I https://localhost:3000"
        },
        {
          "text": "查询 localhost 的 DNS 记录",
          "code": "dig localhost"
        },
        {
          "text": "查看到 localhost 的路由",
          "code": "traceroute localhost"
        },
        {
          "text": "查看 3000 端口占用进程",
          "code": "lsof -i :3000"
        }
      ],
      "answer": 3,
      "explain": "lsof -i :3000 会列出占用该端口的进程和 PID；dig 查 DNS，traceroute 查路由，curl -I 只能看到 HTTP 层结果，不能确认本机谁在监听。",
      "code": "$ curl -I http://localhost:3000\ncurl: (7) Failed to connect to localhost port 3000"
    },
    {
      "id": "z146-fs-network-command-network-command-06",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "先定位 3000 端口的占用进程 · 变式 6",
      "prompt": "本地服务报连接被拒绝，想确认 3000 端口到底有没有进程监听，应该先执行哪条？",
      "options": [
        {
          "text": "查看到 localhost 的路由",
          "code": "traceroute localhost"
        },
        {
          "text": "查看 3000 端口占用进程",
          "code": "lsof -i :3000"
        },
        {
          "text": "请求 HTTPS 响应头",
          "code": "curl -I https://localhost:3000"
        },
        {
          "text": "查询 localhost 的 DNS 记录",
          "code": "dig localhost"
        }
      ],
      "answer": 1,
      "explain": "lsof -i :3000 会列出占用该端口的进程和 PID；dig 查 DNS，traceroute 查路由，curl -I 只能看到 HTTP 层结果，不能确认本机谁在监听。",
      "code": "$ curl -I http://localhost:3000\ncurl: (7) Failed to connect to localhost port 3000"
    },
    {
      "id": "z146-fs-network-command-network-command-07",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "先定位 3000 端口的占用进程 · 变式 7",
      "prompt": "本地服务报连接被拒绝，想确认 3000 端口到底有没有进程监听，应该先执行哪条？",
      "options": [
        {
          "text": "查询 localhost 的 DNS 记录",
          "code": "dig localhost"
        },
        {
          "text": "请求 HTTPS 响应头",
          "code": "curl -I https://localhost:3000"
        },
        {
          "text": "查看到 localhost 的路由",
          "code": "traceroute localhost"
        },
        {
          "text": "查看 3000 端口占用进程",
          "code": "lsof -i :3000"
        }
      ],
      "answer": 3,
      "explain": "lsof -i :3000 会列出占用该端口的进程和 PID；dig 查 DNS，traceroute 查路由，curl -I 只能看到 HTTP 层结果，不能确认本机谁在监听。",
      "code": "$ curl -I http://localhost:3000\ncurl: (7) Failed to connect to localhost port 3000"
    },
    {
      "id": "z146-fs-network-command-network-command-08",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "先定位 3000 端口的占用进程 · 变式 8",
      "prompt": "本地服务报连接被拒绝，想确认 3000 端口到底有没有进程监听，应该先执行哪条？",
      "options": [
        {
          "text": "请求 HTTPS 响应头",
          "code": "curl -I https://localhost:3000"
        },
        {
          "text": "查询 localhost 的 DNS 记录",
          "code": "dig localhost"
        },
        {
          "text": "查看到 localhost 的路由",
          "code": "traceroute localhost"
        },
        {
          "text": "查看 3000 端口占用进程",
          "code": "lsof -i :3000"
        }
      ],
      "answer": 3,
      "explain": "lsof -i :3000 会列出占用该端口的进程和 PID；dig 查 DNS，traceroute 查路由，curl -I 只能看到 HTTP 层结果，不能确认本机谁在监听。",
      "code": "$ curl -I http://localhost:3000\ncurl: (7) Failed to connect to localhost port 3000"
    },
    {
      "id": "z146-fs-network-command-network-command-09",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "先定位 3000 端口的占用进程 · 变式 9",
      "prompt": "本地服务报连接被拒绝，想确认 3000 端口到底有没有进程监听，应该先执行哪条？",
      "options": [
        {
          "text": "查询 localhost 的 DNS 记录",
          "code": "dig localhost"
        },
        {
          "text": "查看到 localhost 的路由",
          "code": "traceroute localhost"
        },
        {
          "text": "请求 HTTPS 响应头",
          "code": "curl -I https://localhost:3000"
        },
        {
          "text": "查看 3000 端口占用进程",
          "code": "lsof -i :3000"
        }
      ],
      "answer": 3,
      "explain": "lsof -i :3000 会列出占用该端口的进程和 PID；dig 查 DNS，traceroute 查路由，curl -I 只能看到 HTTP 层结果，不能确认本机谁在监听。",
      "code": "$ curl -I http://localhost:3000\ncurl: (7) Failed to connect to localhost port 3000"
    },
    {
      "id": "z146-fs-network-command-network-command-10",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "先定位 3000 端口的占用进程 · 变式 10",
      "prompt": "本地服务报连接被拒绝，想确认 3000 端口到底有没有进程监听，应该先执行哪条？",
      "options": [
        {
          "text": "查看 3000 端口占用进程",
          "code": "lsof -i :3000"
        },
        {
          "text": "请求 HTTPS 响应头",
          "code": "curl -I https://localhost:3000"
        },
        {
          "text": "查看到 localhost 的路由",
          "code": "traceroute localhost"
        },
        {
          "text": "查询 localhost 的 DNS 记录",
          "code": "dig localhost"
        }
      ],
      "answer": 0,
      "explain": "lsof -i :3000 会列出占用该端口的进程和 PID；dig 查 DNS，traceroute 查路由，curl -I 只能看到 HTTP 层结果，不能确认本机谁在监听。",
      "code": "$ curl -I http://localhost:3000\ncurl: (7) Failed to connect to localhost port 3000"
    },
    {
      "id": "z146-fs-network-command-network-command-2-01",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "谁在监听 3000 端口 · 变式 1",
      "prompt": "Linux 服务器上想看到监听 3000 端口的进程和 PID，选哪条命令？",
      "options": [
        {
          "text": "查看路由表",
          "code": "ip route"
        },
        {
          "text": "只列 TCP 监听并过滤 3000",
          "code": "ss -ltnp 'sport = :3000'"
        },
        {
          "text": "测试 DNS",
          "code": "dig localhost"
        },
        {
          "text": "查看所有已建立连接",
          "code": "ss -tn"
        }
      ],
      "answer": 1,
      "explain": "ss -l 只看 listening，-t 限定 TCP，-n 显示数字端口，-p 显示进程；再按 sport=:3000 过滤即可定位占用者。"
    },
    {
      "id": "z146-fs-network-command-network-command-2-02",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "谁在监听 3000 端口 · 变式 2",
      "prompt": "Linux 服务器上想看到监听 3000 端口的进程和 PID，选哪条命令？",
      "options": [
        {
          "text": "查看路由表",
          "code": "ip route"
        },
        {
          "text": "只列 TCP 监听并过滤 3000",
          "code": "ss -ltnp 'sport = :3000'"
        },
        {
          "text": "测试 DNS",
          "code": "dig localhost"
        },
        {
          "text": "查看所有已建立连接",
          "code": "ss -tn"
        }
      ],
      "answer": 1,
      "explain": "ss -l 只看 listening，-t 限定 TCP，-n 显示数字端口，-p 显示进程；再按 sport=:3000 过滤即可定位占用者。"
    },
    {
      "id": "z146-fs-network-command-network-command-2-03",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "谁在监听 3000 端口 · 变式 3",
      "prompt": "Linux 服务器上想看到监听 3000 端口的进程和 PID，选哪条命令？",
      "options": [
        {
          "text": "查看所有已建立连接",
          "code": "ss -tn"
        },
        {
          "text": "查看路由表",
          "code": "ip route"
        },
        {
          "text": "只列 TCP 监听并过滤 3000",
          "code": "ss -ltnp 'sport = :3000'"
        },
        {
          "text": "测试 DNS",
          "code": "dig localhost"
        }
      ],
      "answer": 2,
      "explain": "ss -l 只看 listening，-t 限定 TCP，-n 显示数字端口，-p 显示进程；再按 sport=:3000 过滤即可定位占用者。"
    },
    {
      "id": "z146-fs-network-command-network-command-2-04",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "谁在监听 3000 端口 · 变式 4",
      "prompt": "Linux 服务器上想看到监听 3000 端口的进程和 PID，选哪条命令？",
      "options": [
        {
          "text": "查看所有已建立连接",
          "code": "ss -tn"
        },
        {
          "text": "测试 DNS",
          "code": "dig localhost"
        },
        {
          "text": "只列 TCP 监听并过滤 3000",
          "code": "ss -ltnp 'sport = :3000'"
        },
        {
          "text": "查看路由表",
          "code": "ip route"
        }
      ],
      "answer": 2,
      "explain": "ss -l 只看 listening，-t 限定 TCP，-n 显示数字端口，-p 显示进程；再按 sport=:3000 过滤即可定位占用者。"
    },
    {
      "id": "z146-fs-network-command-network-command-2-05",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "谁在监听 3000 端口 · 变式 5",
      "prompt": "Linux 服务器上想看到监听 3000 端口的进程和 PID，选哪条命令？",
      "options": [
        {
          "text": "只列 TCP 监听并过滤 3000",
          "code": "ss -ltnp 'sport = :3000'"
        },
        {
          "text": "查看所有已建立连接",
          "code": "ss -tn"
        },
        {
          "text": "查看路由表",
          "code": "ip route"
        },
        {
          "text": "测试 DNS",
          "code": "dig localhost"
        }
      ],
      "answer": 0,
      "explain": "ss -l 只看 listening，-t 限定 TCP，-n 显示数字端口，-p 显示进程；再按 sport=:3000 过滤即可定位占用者。"
    },
    {
      "id": "z146-fs-network-command-network-command-2-06",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "谁在监听 3000 端口 · 变式 6",
      "prompt": "Linux 服务器上想看到监听 3000 端口的进程和 PID，选哪条命令？",
      "options": [
        {
          "text": "查看所有已建立连接",
          "code": "ss -tn"
        },
        {
          "text": "测试 DNS",
          "code": "dig localhost"
        },
        {
          "text": "只列 TCP 监听并过滤 3000",
          "code": "ss -ltnp 'sport = :3000'"
        },
        {
          "text": "查看路由表",
          "code": "ip route"
        }
      ],
      "answer": 2,
      "explain": "ss -l 只看 listening，-t 限定 TCP，-n 显示数字端口，-p 显示进程；再按 sport=:3000 过滤即可定位占用者。"
    },
    {
      "id": "z146-fs-network-command-network-command-2-07",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "谁在监听 3000 端口 · 变式 7",
      "prompt": "Linux 服务器上想看到监听 3000 端口的进程和 PID，选哪条命令？",
      "options": [
        {
          "text": "查看路由表",
          "code": "ip route"
        },
        {
          "text": "查看所有已建立连接",
          "code": "ss -tn"
        },
        {
          "text": "测试 DNS",
          "code": "dig localhost"
        },
        {
          "text": "只列 TCP 监听并过滤 3000",
          "code": "ss -ltnp 'sport = :3000'"
        }
      ],
      "answer": 3,
      "explain": "ss -l 只看 listening，-t 限定 TCP，-n 显示数字端口，-p 显示进程；再按 sport=:3000 过滤即可定位占用者。"
    },
    {
      "id": "z146-fs-network-command-network-command-2-08",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "谁在监听 3000 端口 · 变式 8",
      "prompt": "Linux 服务器上想看到监听 3000 端口的进程和 PID，选哪条命令？",
      "options": [
        {
          "text": "测试 DNS",
          "code": "dig localhost"
        },
        {
          "text": "查看所有已建立连接",
          "code": "ss -tn"
        },
        {
          "text": "查看路由表",
          "code": "ip route"
        },
        {
          "text": "只列 TCP 监听并过滤 3000",
          "code": "ss -ltnp 'sport = :3000'"
        }
      ],
      "answer": 3,
      "explain": "ss -l 只看 listening，-t 限定 TCP，-n 显示数字端口，-p 显示进程；再按 sport=:3000 过滤即可定位占用者。"
    },
    {
      "id": "z146-fs-network-command-network-command-2-09",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "谁在监听 3000 端口 · 变式 9",
      "prompt": "Linux 服务器上想看到监听 3000 端口的进程和 PID，选哪条命令？",
      "options": [
        {
          "text": "查看所有已建立连接",
          "code": "ss -tn"
        },
        {
          "text": "只列 TCP 监听并过滤 3000",
          "code": "ss -ltnp 'sport = :3000'"
        },
        {
          "text": "查看路由表",
          "code": "ip route"
        },
        {
          "text": "测试 DNS",
          "code": "dig localhost"
        }
      ],
      "answer": 1,
      "explain": "ss -l 只看 listening，-t 限定 TCP，-n 显示数字端口，-p 显示进程；再按 sport=:3000 过滤即可定位占用者。"
    },
    {
      "id": "z146-fs-network-command-network-command-2-10",
      "subject": "network",
      "type": "command",
      "points": 0.1,
      "title": "谁在监听 3000 端口 · 变式 10",
      "prompt": "Linux 服务器上想看到监听 3000 端口的进程和 PID，选哪条命令？",
      "options": [
        {
          "text": "只列 TCP 监听并过滤 3000",
          "code": "ss -ltnp 'sport = :3000'"
        },
        {
          "text": "测试 DNS",
          "code": "dig localhost"
        },
        {
          "text": "查看所有已建立连接",
          "code": "ss -tn"
        },
        {
          "text": "查看路由表",
          "code": "ip route"
        }
      ],
      "answer": 0,
      "explain": "ss -l 只看 listening，-t 限定 TCP，-n 显示数字端口，-p 显示进程；再按 sport=:3000 过滤即可定位占用者。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-01",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 1",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        }
      ],
      "answer": 1,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-02",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 2",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-03",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 3",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        }
      ],
      "answer": 2,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-04",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 4",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        }
      ],
      "answer": 1,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-05",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 5",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        }
      ],
      "answer": 2,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-06",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 6",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        }
      ],
      "answer": 1,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-07",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 7",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        }
      ],
      "answer": 0,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-08",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 8",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-09",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 9",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-10",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 10",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        }
      ],
      "answer": 0,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-11",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 11",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        }
      ],
      "answer": 1,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-12",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 12",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-13",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 13",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        }
      ],
      "answer": 1,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-14",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 14",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        }
      ],
      "answer": 0,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-15",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 15",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        }
      ],
      "answer": 1,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-16",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 16",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        }
      ],
      "answer": 2,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-17",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 17",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        }
      ],
      "answer": 2,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-18",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 18",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        }
      ],
      "answer": 1,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-19",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 19",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        }
      ],
      "answer": 1,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-20",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 20",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        }
      ],
      "answer": 1,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-21",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 21",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        }
      ],
      "answer": 1,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-22",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 22",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        }
      ],
      "answer": 1,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-23",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 23",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-24",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 24",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        }
      ],
      "answer": 2,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-25",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 25",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        }
      ],
      "answer": 0,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-26",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 26",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-27",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 27",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-28",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 28",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        }
      ],
      "answer": 1,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-29",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 29",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-30",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 为什么返回 502？ · 变式 30",
      "prompt": "Nginx 返回 502 Bad Gateway，后端日志正常且服务确实监听 3000。看配置，选正确补丁。",
      "code": "location /api/ {\n    proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "不转发，直接返回 200",
          "code": "return 200 \"ok\";"
        },
        {
          "text": "把上游端口改成服务真正监听的 3000",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把上游改成 HTTPS",
          "code": "proxy_pass https://127.0.0.1:3001;"
        },
        {
          "text": "打开目录列表",
          "code": "autoindex on;"
        }
      ],
      "answer": 1,
      "explain": "502 是 Nginx 连不上 upstream。配置写 3001、服务在 3000，就是端口错配。改回 3000 才能把请求送到真实进程；返回 200 是掩盖问题，HTTPS 和目录列表都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-01",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 1",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        }
      ],
      "answer": 2,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-02",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 2",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        }
      ],
      "answer": 1,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-03",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 3",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        }
      ],
      "answer": 2,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-04",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 4",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        }
      ],
      "answer": 0,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-05",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 5",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-06",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 6",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        }
      ],
      "answer": 1,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-07",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 7",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-08",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 8",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-09",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 9",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-10",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 10",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        }
      ],
      "answer": 0,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-11",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 11",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        }
      ],
      "answer": 1,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-12",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 12",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        }
      ],
      "answer": 0,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-13",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 13",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-14",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 14",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        }
      ],
      "answer": 1,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-15",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 15",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        }
      ],
      "answer": 1,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-16",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 16",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        }
      ],
      "answer": 1,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-17",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 17",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        }
      ],
      "answer": 1,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-18",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 18",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-19",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 19",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        }
      ],
      "answer": 1,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-20",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 20",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        }
      ],
      "answer": 2,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-21",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 21",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        }
      ],
      "answer": 0,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-22",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 22",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        }
      ],
      "answer": 1,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-23",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 23",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        }
      ],
      "answer": 0,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-24",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 24",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        }
      ],
      "answer": 1,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-25",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 25",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        }
      ],
      "answer": 0,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-26",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 26",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-27",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 27",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        }
      ],
      "answer": 3,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-28",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 28",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        },
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        }
      ],
      "answer": 1,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-29",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 29",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        }
      ],
      "answer": 0,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-network-debug-network-debug-2-30",
      "subject": "network",
      "type": "debug",
      "points": 0.1,
      "title": "Nginx 502 是上游端口写错了 · 变式 30",
      "prompt": "应用监听 3000，Nginx 返回 502。看配置，选正确修复。",
      "code": "location /api/ {\n  proxy_pass http://127.0.0.1:3001;\n}",
      "options": [
        {
          "text": "把 upstream 端口改成应用真实端口",
          "code": "proxy_pass http://127.0.0.1:3000;"
        },
        {
          "text": "给 Nginx 加 777 权限",
          "code": "chmod -R 777 /etc/nginx"
        },
        {
          "text": "重启数据库",
          "code": "systemctl restart postgresql"
        },
        {
          "text": "把 proxy_pass 改成静态文件路径",
          "code": "root /var/www/html;"
        }
      ],
      "answer": 0,
      "explain": "502 表示 Nginx 连不上上游。应用在 3000，配置却指向 3001，改回 3000 即可；静态 root、权限和数据库都不解决上游连接。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-01",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "复合索引怎么用才有效？ · 变式 1",
      "prompt": "表上有复合索引 (user_id, created_at)。下面哪个查询最能用上这个索引？",
      "options": [
        {
          "text": "WHERE user_id LIKE '%42%'"
        },
        {
          "text": "WHERE user_id = 42 ORDER BY created_at DESC"
        },
        {
          "text": "WHERE created_at > '2026-01-01'"
        },
        {
          "text": "ORDER BY id DESC"
        }
      ],
      "answer": 1,
      "explain": "复合索引遵循最左前缀。user_id 等值匹配后，created_at 可以继续支持范围与排序。只查第二列、前导通配符、按无关的 id 排序，都无法完整利用这个索引。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-02",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "复合索引怎么用才有效？ · 变式 2",
      "prompt": "表上有复合索引 (user_id, created_at)。下面哪个查询最能用上这个索引？",
      "options": [
        {
          "text": "WHERE user_id LIKE '%42%'"
        },
        {
          "text": "WHERE created_at > '2026-01-01'"
        },
        {
          "text": "ORDER BY id DESC"
        },
        {
          "text": "WHERE user_id = 42 ORDER BY created_at DESC"
        }
      ],
      "answer": 3,
      "explain": "复合索引遵循最左前缀。user_id 等值匹配后，created_at 可以继续支持范围与排序。只查第二列、前导通配符、按无关的 id 排序，都无法完整利用这个索引。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-03",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "复合索引怎么用才有效？ · 变式 3",
      "prompt": "表上有复合索引 (user_id, created_at)。下面哪个查询最能用上这个索引？",
      "options": [
        {
          "text": "WHERE user_id = 42 ORDER BY created_at DESC"
        },
        {
          "text": "ORDER BY id DESC"
        },
        {
          "text": "WHERE created_at > '2026-01-01'"
        },
        {
          "text": "WHERE user_id LIKE '%42%'"
        }
      ],
      "answer": 0,
      "explain": "复合索引遵循最左前缀。user_id 等值匹配后，created_at 可以继续支持范围与排序。只查第二列、前导通配符、按无关的 id 排序，都无法完整利用这个索引。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-04",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "复合索引怎么用才有效？ · 变式 4",
      "prompt": "表上有复合索引 (user_id, created_at)。下面哪个查询最能用上这个索引？",
      "options": [
        {
          "text": "WHERE created_at > '2026-01-01'"
        },
        {
          "text": "ORDER BY id DESC"
        },
        {
          "text": "WHERE user_id LIKE '%42%'"
        },
        {
          "text": "WHERE user_id = 42 ORDER BY created_at DESC"
        }
      ],
      "answer": 3,
      "explain": "复合索引遵循最左前缀。user_id 等值匹配后，created_at 可以继续支持范围与排序。只查第二列、前导通配符、按无关的 id 排序，都无法完整利用这个索引。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-05",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "复合索引怎么用才有效？ · 变式 5",
      "prompt": "表上有复合索引 (user_id, created_at)。下面哪个查询最能用上这个索引？",
      "options": [
        {
          "text": "ORDER BY id DESC"
        },
        {
          "text": "WHERE user_id = 42 ORDER BY created_at DESC"
        },
        {
          "text": "WHERE user_id LIKE '%42%'"
        },
        {
          "text": "WHERE created_at > '2026-01-01'"
        }
      ],
      "answer": 1,
      "explain": "复合索引遵循最左前缀。user_id 等值匹配后，created_at 可以继续支持范围与排序。只查第二列、前导通配符、按无关的 id 排序，都无法完整利用这个索引。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-06",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "复合索引怎么用才有效？ · 变式 6",
      "prompt": "表上有复合索引 (user_id, created_at)。下面哪个查询最能用上这个索引？",
      "options": [
        {
          "text": "WHERE user_id LIKE '%42%'"
        },
        {
          "text": "WHERE created_at > '2026-01-01'"
        },
        {
          "text": "ORDER BY id DESC"
        },
        {
          "text": "WHERE user_id = 42 ORDER BY created_at DESC"
        }
      ],
      "answer": 3,
      "explain": "复合索引遵循最左前缀。user_id 等值匹配后，created_at 可以继续支持范围与排序。只查第二列、前导通配符、按无关的 id 排序，都无法完整利用这个索引。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-07",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "复合索引怎么用才有效？ · 变式 7",
      "prompt": "表上有复合索引 (user_id, created_at)。下面哪个查询最能用上这个索引？",
      "options": [
        {
          "text": "WHERE user_id = 42 ORDER BY created_at DESC"
        },
        {
          "text": "ORDER BY id DESC"
        },
        {
          "text": "WHERE user_id LIKE '%42%'"
        },
        {
          "text": "WHERE created_at > '2026-01-01'"
        }
      ],
      "answer": 0,
      "explain": "复合索引遵循最左前缀。user_id 等值匹配后，created_at 可以继续支持范围与排序。只查第二列、前导通配符、按无关的 id 排序，都无法完整利用这个索引。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-08",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "复合索引怎么用才有效？ · 变式 8",
      "prompt": "表上有复合索引 (user_id, created_at)。下面哪个查询最能用上这个索引？",
      "options": [
        {
          "text": "ORDER BY id DESC"
        },
        {
          "text": "WHERE user_id = 42 ORDER BY created_at DESC"
        },
        {
          "text": "WHERE user_id LIKE '%42%'"
        },
        {
          "text": "WHERE created_at > '2026-01-01'"
        }
      ],
      "answer": 1,
      "explain": "复合索引遵循最左前缀。user_id 等值匹配后，created_at 可以继续支持范围与排序。只查第二列、前导通配符、按无关的 id 排序，都无法完整利用这个索引。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-09",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "复合索引怎么用才有效？ · 变式 9",
      "prompt": "表上有复合索引 (user_id, created_at)。下面哪个查询最能用上这个索引？",
      "options": [
        {
          "text": "WHERE user_id = 42 ORDER BY created_at DESC"
        },
        {
          "text": "WHERE user_id LIKE '%42%'"
        },
        {
          "text": "ORDER BY id DESC"
        },
        {
          "text": "WHERE created_at > '2026-01-01'"
        }
      ],
      "answer": 0,
      "explain": "复合索引遵循最左前缀。user_id 等值匹配后，created_at 可以继续支持范围与排序。只查第二列、前导通配符、按无关的 id 排序，都无法完整利用这个索引。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-10",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "复合索引怎么用才有效？ · 变式 10",
      "prompt": "表上有复合索引 (user_id, created_at)。下面哪个查询最能用上这个索引？",
      "options": [
        {
          "text": "WHERE created_at > '2026-01-01'"
        },
        {
          "text": "ORDER BY id DESC"
        },
        {
          "text": "WHERE user_id LIKE '%42%'"
        },
        {
          "text": "WHERE user_id = 42 ORDER BY created_at DESC"
        }
      ],
      "answer": 3,
      "explain": "复合索引遵循最左前缀。user_id 等值匹配后，created_at 可以继续支持范围与排序。只查第二列、前导通配符、按无关的 id 排序，都无法完整利用这个索引。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-2-01",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "哪种隔离级别能避免不可重复读？ · 变式 1",
      "prompt": "同一事务内两次读取同一行，想避免中途被其他事务改掉，至少需要哪种隔离级别？",
      "options": [
        {
          "text": "Read Committed"
        },
        {
          "text": "Read Uncommitted"
        },
        {
          "text": "Repeatable Read"
        },
        {
          "text": "不需要隔离级别"
        }
      ],
      "answer": 2,
      "explain": "不可重复读是同一事务两次读到不同版本。Repeatable Read 保证事务内同一行快照稳定；Read Committed 每次读都可能看到新提交。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-2-02",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "哪种隔离级别能避免不可重复读？ · 变式 2",
      "prompt": "同一事务内两次读取同一行，想避免中途被其他事务改掉，至少需要哪种隔离级别？",
      "options": [
        {
          "text": "Read Committed"
        },
        {
          "text": "Read Uncommitted"
        },
        {
          "text": "Repeatable Read"
        },
        {
          "text": "不需要隔离级别"
        }
      ],
      "answer": 2,
      "explain": "不可重复读是同一事务两次读到不同版本。Repeatable Read 保证事务内同一行快照稳定；Read Committed 每次读都可能看到新提交。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-2-03",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "哪种隔离级别能避免不可重复读？ · 变式 3",
      "prompt": "同一事务内两次读取同一行，想避免中途被其他事务改掉，至少需要哪种隔离级别？",
      "options": [
        {
          "text": "不需要隔离级别"
        },
        {
          "text": "Read Committed"
        },
        {
          "text": "Read Uncommitted"
        },
        {
          "text": "Repeatable Read"
        }
      ],
      "answer": 3,
      "explain": "不可重复读是同一事务两次读到不同版本。Repeatable Read 保证事务内同一行快照稳定；Read Committed 每次读都可能看到新提交。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-2-04",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "哪种隔离级别能避免不可重复读？ · 变式 4",
      "prompt": "同一事务内两次读取同一行，想避免中途被其他事务改掉，至少需要哪种隔离级别？",
      "options": [
        {
          "text": "不需要隔离级别"
        },
        {
          "text": "Repeatable Read"
        },
        {
          "text": "Read Uncommitted"
        },
        {
          "text": "Read Committed"
        }
      ],
      "answer": 1,
      "explain": "不可重复读是同一事务两次读到不同版本。Repeatable Read 保证事务内同一行快照稳定；Read Committed 每次读都可能看到新提交。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-2-05",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "哪种隔离级别能避免不可重复读？ · 变式 5",
      "prompt": "同一事务内两次读取同一行，想避免中途被其他事务改掉，至少需要哪种隔离级别？",
      "options": [
        {
          "text": "Read Uncommitted"
        },
        {
          "text": "不需要隔离级别"
        },
        {
          "text": "Read Committed"
        },
        {
          "text": "Repeatable Read"
        }
      ],
      "answer": 3,
      "explain": "不可重复读是同一事务两次读到不同版本。Repeatable Read 保证事务内同一行快照稳定；Read Committed 每次读都可能看到新提交。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-2-06",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "哪种隔离级别能避免不可重复读？ · 变式 6",
      "prompt": "同一事务内两次读取同一行，想避免中途被其他事务改掉，至少需要哪种隔离级别？",
      "options": [
        {
          "text": "不需要隔离级别"
        },
        {
          "text": "Repeatable Read"
        },
        {
          "text": "Read Uncommitted"
        },
        {
          "text": "Read Committed"
        }
      ],
      "answer": 1,
      "explain": "不可重复读是同一事务两次读到不同版本。Repeatable Read 保证事务内同一行快照稳定；Read Committed 每次读都可能看到新提交。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-2-07",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "哪种隔离级别能避免不可重复读？ · 变式 7",
      "prompt": "同一事务内两次读取同一行，想避免中途被其他事务改掉，至少需要哪种隔离级别？",
      "options": [
        {
          "text": "Read Committed"
        },
        {
          "text": "不需要隔离级别"
        },
        {
          "text": "Repeatable Read"
        },
        {
          "text": "Read Uncommitted"
        }
      ],
      "answer": 2,
      "explain": "不可重复读是同一事务两次读到不同版本。Repeatable Read 保证事务内同一行快照稳定；Read Committed 每次读都可能看到新提交。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-2-08",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "哪种隔离级别能避免不可重复读？ · 变式 8",
      "prompt": "同一事务内两次读取同一行，想避免中途被其他事务改掉，至少需要哪种隔离级别？",
      "options": [
        {
          "text": "Repeatable Read"
        },
        {
          "text": "不需要隔离级别"
        },
        {
          "text": "Read Committed"
        },
        {
          "text": "Read Uncommitted"
        }
      ],
      "answer": 0,
      "explain": "不可重复读是同一事务两次读到不同版本。Repeatable Read 保证事务内同一行快照稳定；Read Committed 每次读都可能看到新提交。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-2-09",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "哪种隔离级别能避免不可重复读？ · 变式 9",
      "prompt": "同一事务内两次读取同一行，想避免中途被其他事务改掉，至少需要哪种隔离级别？",
      "options": [
        {
          "text": "不需要隔离级别"
        },
        {
          "text": "Read Uncommitted"
        },
        {
          "text": "Read Committed"
        },
        {
          "text": "Repeatable Read"
        }
      ],
      "answer": 3,
      "explain": "不可重复读是同一事务两次读到不同版本。Repeatable Read 保证事务内同一行快照稳定；Read Committed 每次读都可能看到新提交。"
    },
    {
      "id": "z146-fs-database-choice-database-choice-2-10",
      "subject": "database",
      "type": "choice",
      "points": 0.1,
      "title": "哪种隔离级别能避免不可重复读？ · 变式 10",
      "prompt": "同一事务内两次读取同一行，想避免中途被其他事务改掉，至少需要哪种隔离级别？",
      "options": [
        {
          "text": "Read Uncommitted"
        },
        {
          "text": "Repeatable Read"
        },
        {
          "text": "不需要隔离级别"
        },
        {
          "text": "Read Committed"
        }
      ],
      "answer": 1,
      "explain": "不可重复读是同一事务两次读到不同版本。Repeatable Read 保证事务内同一行快照稳定；Read Committed 每次读都可能看到新提交。"
    },
    {
      "id": "z146-fs-database-command-database-command-01",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "数据库容器到底起没起 · 变式 1",
      "prompt": "本地 API 连不上 Postgres，怀疑 Compose 里的 db 容器没有正常运行。想先看服务状态和端口，选哪条？",
      "options": [
        {
          "text": "跟踪 db 日志",
          "code": "docker compose logs -f db"
        },
        {
          "text": "停止整个服务栈",
          "code": "docker compose down"
        },
        {
          "text": "进入 db 容器执行 SQL",
          "code": "docker compose exec db psql -U app"
        },
        {
          "text": "列出 Compose 服务与运行状态",
          "code": "docker compose ps"
        }
      ],
      "answer": 3,
      "explain": "docker compose ps 先确认 db 是否 Up、端口是否映射；服务没起时 logs 才有意义，exec 只能对已运行容器执行，down 会进一步停掉服务。",
      "code": "$ curl http://localhost:8080/api/orders\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-database-command-database-command-02",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "数据库容器到底起没起 · 变式 2",
      "prompt": "本地 API 连不上 Postgres，怀疑 Compose 里的 db 容器没有正常运行。想先看服务状态和端口，选哪条？",
      "options": [
        {
          "text": "进入 db 容器执行 SQL",
          "code": "docker compose exec db psql -U app"
        },
        {
          "text": "列出 Compose 服务与运行状态",
          "code": "docker compose ps"
        },
        {
          "text": "跟踪 db 日志",
          "code": "docker compose logs -f db"
        },
        {
          "text": "停止整个服务栈",
          "code": "docker compose down"
        }
      ],
      "answer": 1,
      "explain": "docker compose ps 先确认 db 是否 Up、端口是否映射；服务没起时 logs 才有意义，exec 只能对已运行容器执行，down 会进一步停掉服务。",
      "code": "$ curl http://localhost:8080/api/orders\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-database-command-database-command-03",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "数据库容器到底起没起 · 变式 3",
      "prompt": "本地 API 连不上 Postgres，怀疑 Compose 里的 db 容器没有正常运行。想先看服务状态和端口，选哪条？",
      "options": [
        {
          "text": "跟踪 db 日志",
          "code": "docker compose logs -f db"
        },
        {
          "text": "进入 db 容器执行 SQL",
          "code": "docker compose exec db psql -U app"
        },
        {
          "text": "列出 Compose 服务与运行状态",
          "code": "docker compose ps"
        },
        {
          "text": "停止整个服务栈",
          "code": "docker compose down"
        }
      ],
      "answer": 2,
      "explain": "docker compose ps 先确认 db 是否 Up、端口是否映射；服务没起时 logs 才有意义，exec 只能对已运行容器执行，down 会进一步停掉服务。",
      "code": "$ curl http://localhost:8080/api/orders\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-database-command-database-command-04",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "数据库容器到底起没起 · 变式 4",
      "prompt": "本地 API 连不上 Postgres，怀疑 Compose 里的 db 容器没有正常运行。想先看服务状态和端口，选哪条？",
      "options": [
        {
          "text": "跟踪 db 日志",
          "code": "docker compose logs -f db"
        },
        {
          "text": "列出 Compose 服务与运行状态",
          "code": "docker compose ps"
        },
        {
          "text": "进入 db 容器执行 SQL",
          "code": "docker compose exec db psql -U app"
        },
        {
          "text": "停止整个服务栈",
          "code": "docker compose down"
        }
      ],
      "answer": 1,
      "explain": "docker compose ps 先确认 db 是否 Up、端口是否映射；服务没起时 logs 才有意义，exec 只能对已运行容器执行，down 会进一步停掉服务。",
      "code": "$ curl http://localhost:8080/api/orders\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-database-command-database-command-05",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "数据库容器到底起没起 · 变式 5",
      "prompt": "本地 API 连不上 Postgres，怀疑 Compose 里的 db 容器没有正常运行。想先看服务状态和端口，选哪条？",
      "options": [
        {
          "text": "跟踪 db 日志",
          "code": "docker compose logs -f db"
        },
        {
          "text": "进入 db 容器执行 SQL",
          "code": "docker compose exec db psql -U app"
        },
        {
          "text": "列出 Compose 服务与运行状态",
          "code": "docker compose ps"
        },
        {
          "text": "停止整个服务栈",
          "code": "docker compose down"
        }
      ],
      "answer": 2,
      "explain": "docker compose ps 先确认 db 是否 Up、端口是否映射；服务没起时 logs 才有意义，exec 只能对已运行容器执行，down 会进一步停掉服务。",
      "code": "$ curl http://localhost:8080/api/orders\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-database-command-database-command-06",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "数据库容器到底起没起 · 变式 6",
      "prompt": "本地 API 连不上 Postgres，怀疑 Compose 里的 db 容器没有正常运行。想先看服务状态和端口，选哪条？",
      "options": [
        {
          "text": "进入 db 容器执行 SQL",
          "code": "docker compose exec db psql -U app"
        },
        {
          "text": "停止整个服务栈",
          "code": "docker compose down"
        },
        {
          "text": "列出 Compose 服务与运行状态",
          "code": "docker compose ps"
        },
        {
          "text": "跟踪 db 日志",
          "code": "docker compose logs -f db"
        }
      ],
      "answer": 2,
      "explain": "docker compose ps 先确认 db 是否 Up、端口是否映射；服务没起时 logs 才有意义，exec 只能对已运行容器执行，down 会进一步停掉服务。",
      "code": "$ curl http://localhost:8080/api/orders\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-database-command-database-command-07",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "数据库容器到底起没起 · 变式 7",
      "prompt": "本地 API 连不上 Postgres，怀疑 Compose 里的 db 容器没有正常运行。想先看服务状态和端口，选哪条？",
      "options": [
        {
          "text": "跟踪 db 日志",
          "code": "docker compose logs -f db"
        },
        {
          "text": "列出 Compose 服务与运行状态",
          "code": "docker compose ps"
        },
        {
          "text": "停止整个服务栈",
          "code": "docker compose down"
        },
        {
          "text": "进入 db 容器执行 SQL",
          "code": "docker compose exec db psql -U app"
        }
      ],
      "answer": 1,
      "explain": "docker compose ps 先确认 db 是否 Up、端口是否映射；服务没起时 logs 才有意义，exec 只能对已运行容器执行，down 会进一步停掉服务。",
      "code": "$ curl http://localhost:8080/api/orders\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-database-command-database-command-08",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "数据库容器到底起没起 · 变式 8",
      "prompt": "本地 API 连不上 Postgres，怀疑 Compose 里的 db 容器没有正常运行。想先看服务状态和端口，选哪条？",
      "options": [
        {
          "text": "列出 Compose 服务与运行状态",
          "code": "docker compose ps"
        },
        {
          "text": "进入 db 容器执行 SQL",
          "code": "docker compose exec db psql -U app"
        },
        {
          "text": "停止整个服务栈",
          "code": "docker compose down"
        },
        {
          "text": "跟踪 db 日志",
          "code": "docker compose logs -f db"
        }
      ],
      "answer": 0,
      "explain": "docker compose ps 先确认 db 是否 Up、端口是否映射；服务没起时 logs 才有意义，exec 只能对已运行容器执行，down 会进一步停掉服务。",
      "code": "$ curl http://localhost:8080/api/orders\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-database-command-database-command-09",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "数据库容器到底起没起 · 变式 9",
      "prompt": "本地 API 连不上 Postgres，怀疑 Compose 里的 db 容器没有正常运行。想先看服务状态和端口，选哪条？",
      "options": [
        {
          "text": "跟踪 db 日志",
          "code": "docker compose logs -f db"
        },
        {
          "text": "列出 Compose 服务与运行状态",
          "code": "docker compose ps"
        },
        {
          "text": "停止整个服务栈",
          "code": "docker compose down"
        },
        {
          "text": "进入 db 容器执行 SQL",
          "code": "docker compose exec db psql -U app"
        }
      ],
      "answer": 1,
      "explain": "docker compose ps 先确认 db 是否 Up、端口是否映射；服务没起时 logs 才有意义，exec 只能对已运行容器执行，down 会进一步停掉服务。",
      "code": "$ curl http://localhost:8080/api/orders\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-database-command-database-command-10",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "数据库容器到底起没起 · 变式 10",
      "prompt": "本地 API 连不上 Postgres，怀疑 Compose 里的 db 容器没有正常运行。想先看服务状态和端口，选哪条？",
      "options": [
        {
          "text": "进入 db 容器执行 SQL",
          "code": "docker compose exec db psql -U app"
        },
        {
          "text": "列出 Compose 服务与运行状态",
          "code": "docker compose ps"
        },
        {
          "text": "停止整个服务栈",
          "code": "docker compose down"
        },
        {
          "text": "跟踪 db 日志",
          "code": "docker compose logs -f db"
        }
      ],
      "answer": 1,
      "explain": "docker compose ps 先确认 db 是否 Up、端口是否映射；服务没起时 logs 才有意义，exec 只能对已运行容器执行，down 会进一步停掉服务。",
      "code": "$ curl http://localhost:8080/api/orders\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-database-command-database-command-2-01",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "看真实执行计划 · 变式 1",
      "prompt": "一条慢查询想看到优化器选择的索引、行数和实际耗时，选哪条？",
      "options": [
        {
          "text": "查看表的列定义",
          "code": "\\d orders"
        },
        {
          "text": "只列出数据库",
          "code": "SHOW DATABASES;"
        },
        {
          "text": "执行并显示实际计划",
          "code": "EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;"
        },
        {
          "text": "删除查询缓存",
          "code": "RESET QUERY CACHE;"
        }
      ],
      "answer": 2,
      "explain": "EXPLAIN 只给估算计划；EXPLAIN ANALYZE 会真正执行并给出 actual rows/time，能确认索引是否命中以及哪一步最慢。"
    },
    {
      "id": "z146-fs-database-command-database-command-2-02",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "看真实执行计划 · 变式 2",
      "prompt": "一条慢查询想看到优化器选择的索引、行数和实际耗时，选哪条？",
      "options": [
        {
          "text": "查看表的列定义",
          "code": "\\d orders"
        },
        {
          "text": "删除查询缓存",
          "code": "RESET QUERY CACHE;"
        },
        {
          "text": "只列出数据库",
          "code": "SHOW DATABASES;"
        },
        {
          "text": "执行并显示实际计划",
          "code": "EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;"
        }
      ],
      "answer": 3,
      "explain": "EXPLAIN 只给估算计划；EXPLAIN ANALYZE 会真正执行并给出 actual rows/time，能确认索引是否命中以及哪一步最慢。"
    },
    {
      "id": "z146-fs-database-command-database-command-2-03",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "看真实执行计划 · 变式 3",
      "prompt": "一条慢查询想看到优化器选择的索引、行数和实际耗时，选哪条？",
      "options": [
        {
          "text": "执行并显示实际计划",
          "code": "EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;"
        },
        {
          "text": "删除查询缓存",
          "code": "RESET QUERY CACHE;"
        },
        {
          "text": "查看表的列定义",
          "code": "\\d orders"
        },
        {
          "text": "只列出数据库",
          "code": "SHOW DATABASES;"
        }
      ],
      "answer": 0,
      "explain": "EXPLAIN 只给估算计划；EXPLAIN ANALYZE 会真正执行并给出 actual rows/time，能确认索引是否命中以及哪一步最慢。"
    },
    {
      "id": "z146-fs-database-command-database-command-2-04",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "看真实执行计划 · 变式 4",
      "prompt": "一条慢查询想看到优化器选择的索引、行数和实际耗时，选哪条？",
      "options": [
        {
          "text": "执行并显示实际计划",
          "code": "EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;"
        },
        {
          "text": "删除查询缓存",
          "code": "RESET QUERY CACHE;"
        },
        {
          "text": "查看表的列定义",
          "code": "\\d orders"
        },
        {
          "text": "只列出数据库",
          "code": "SHOW DATABASES;"
        }
      ],
      "answer": 0,
      "explain": "EXPLAIN 只给估算计划；EXPLAIN ANALYZE 会真正执行并给出 actual rows/time，能确认索引是否命中以及哪一步最慢。"
    },
    {
      "id": "z146-fs-database-command-database-command-2-05",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "看真实执行计划 · 变式 5",
      "prompt": "一条慢查询想看到优化器选择的索引、行数和实际耗时，选哪条？",
      "options": [
        {
          "text": "查看表的列定义",
          "code": "\\d orders"
        },
        {
          "text": "删除查询缓存",
          "code": "RESET QUERY CACHE;"
        },
        {
          "text": "只列出数据库",
          "code": "SHOW DATABASES;"
        },
        {
          "text": "执行并显示实际计划",
          "code": "EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;"
        }
      ],
      "answer": 3,
      "explain": "EXPLAIN 只给估算计划；EXPLAIN ANALYZE 会真正执行并给出 actual rows/time，能确认索引是否命中以及哪一步最慢。"
    },
    {
      "id": "z146-fs-database-command-database-command-2-06",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "看真实执行计划 · 变式 6",
      "prompt": "一条慢查询想看到优化器选择的索引、行数和实际耗时，选哪条？",
      "options": [
        {
          "text": "只列出数据库",
          "code": "SHOW DATABASES;"
        },
        {
          "text": "查看表的列定义",
          "code": "\\d orders"
        },
        {
          "text": "删除查询缓存",
          "code": "RESET QUERY CACHE;"
        },
        {
          "text": "执行并显示实际计划",
          "code": "EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;"
        }
      ],
      "answer": 3,
      "explain": "EXPLAIN 只给估算计划；EXPLAIN ANALYZE 会真正执行并给出 actual rows/time，能确认索引是否命中以及哪一步最慢。"
    },
    {
      "id": "z146-fs-database-command-database-command-2-07",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "看真实执行计划 · 变式 7",
      "prompt": "一条慢查询想看到优化器选择的索引、行数和实际耗时，选哪条？",
      "options": [
        {
          "text": "查看表的列定义",
          "code": "\\d orders"
        },
        {
          "text": "执行并显示实际计划",
          "code": "EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;"
        },
        {
          "text": "删除查询缓存",
          "code": "RESET QUERY CACHE;"
        },
        {
          "text": "只列出数据库",
          "code": "SHOW DATABASES;"
        }
      ],
      "answer": 1,
      "explain": "EXPLAIN 只给估算计划；EXPLAIN ANALYZE 会真正执行并给出 actual rows/time，能确认索引是否命中以及哪一步最慢。"
    },
    {
      "id": "z146-fs-database-command-database-command-2-08",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "看真实执行计划 · 变式 8",
      "prompt": "一条慢查询想看到优化器选择的索引、行数和实际耗时，选哪条？",
      "options": [
        {
          "text": "删除查询缓存",
          "code": "RESET QUERY CACHE;"
        },
        {
          "text": "执行并显示实际计划",
          "code": "EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;"
        },
        {
          "text": "查看表的列定义",
          "code": "\\d orders"
        },
        {
          "text": "只列出数据库",
          "code": "SHOW DATABASES;"
        }
      ],
      "answer": 1,
      "explain": "EXPLAIN 只给估算计划；EXPLAIN ANALYZE 会真正执行并给出 actual rows/time，能确认索引是否命中以及哪一步最慢。"
    },
    {
      "id": "z146-fs-database-command-database-command-2-09",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "看真实执行计划 · 变式 9",
      "prompt": "一条慢查询想看到优化器选择的索引、行数和实际耗时，选哪条？",
      "options": [
        {
          "text": "执行并显示实际计划",
          "code": "EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;"
        },
        {
          "text": "删除查询缓存",
          "code": "RESET QUERY CACHE;"
        },
        {
          "text": "查看表的列定义",
          "code": "\\d orders"
        },
        {
          "text": "只列出数据库",
          "code": "SHOW DATABASES;"
        }
      ],
      "answer": 0,
      "explain": "EXPLAIN 只给估算计划；EXPLAIN ANALYZE 会真正执行并给出 actual rows/time，能确认索引是否命中以及哪一步最慢。"
    },
    {
      "id": "z146-fs-database-command-database-command-2-10",
      "subject": "database",
      "type": "command",
      "points": 0.1,
      "title": "看真实执行计划 · 变式 10",
      "prompt": "一条慢查询想看到优化器选择的索引、行数和实际耗时，选哪条？",
      "options": [
        {
          "text": "只列出数据库",
          "code": "SHOW DATABASES;"
        },
        {
          "text": "删除查询缓存",
          "code": "RESET QUERY CACHE;"
        },
        {
          "text": "查看表的列定义",
          "code": "\\d orders"
        },
        {
          "text": "执行并显示实际计划",
          "code": "EXPLAIN ANALYZE SELECT * FROM orders WHERE user_id = 42;"
        }
      ],
      "answer": 3,
      "explain": "EXPLAIN 只给估算计划；EXPLAIN ANALYZE 会真正执行并给出 actual rows/time，能确认索引是否命中以及哪一步最慢。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-01",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 1",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        }
      ],
      "answer": 1,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-02",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 2",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        }
      ],
      "answer": 1,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-03",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 3",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        }
      ],
      "answer": 1,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-04",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 4",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        }
      ],
      "answer": 3,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-05",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 5",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        }
      ],
      "answer": 2,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-06",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 6",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        }
      ],
      "answer": 2,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-07",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 7",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        }
      ],
      "answer": 0,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-08",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 8",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        }
      ],
      "answer": 3,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-09",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 9",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        }
      ],
      "answer": 3,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-10",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 10",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        }
      ],
      "answer": 3,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-11",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 11",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        }
      ],
      "answer": 2,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-12",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 12",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        }
      ],
      "answer": 1,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-13",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 13",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        }
      ],
      "answer": 0,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-14",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 14",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        }
      ],
      "answer": 2,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-15",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 15",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        }
      ],
      "answer": 1,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-16",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 16",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        }
      ],
      "answer": 3,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-17",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 17",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        }
      ],
      "answer": 2,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-18",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 18",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        }
      ],
      "answer": 3,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-19",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 19",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        }
      ],
      "answer": 1,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-20",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 20",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        }
      ],
      "answer": 0,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-21",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 21",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        }
      ],
      "answer": 2,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-22",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 22",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        }
      ],
      "answer": 3,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-23",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 23",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        }
      ],
      "answer": 3,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-24",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 24",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        }
      ],
      "answer": 0,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-25",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 25",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        }
      ],
      "answer": 3,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-26",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 26",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        }
      ],
      "answer": 3,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-27",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 27",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        }
      ],
      "answer": 1,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-28",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 28",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        }
      ],
      "answer": 1,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-29",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 29",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        }
      ],
      "answer": 3,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-30",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "聚合查询为什么报错？ · 变式 30",
      "prompt": "这个查询在 PostgreSQL 严格模式下报聚合错误，但业务还要保留没有订单的用户。选正确修复。",
      "code": "SELECT u.id, u.name, COUNT(o.id) AS order_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nORDER BY u.id;",
      "options": [
        {
          "text": "在最前面加 DISTINCT",
          "code": "SELECT DISTINCT u.id, u.name, COUNT(o.id)"
        },
        {
          "text": "对用户 id 去重",
          "code": "COUNT(DISTINCT u.id) AS order_count"
        },
        {
          "text": "按用户主键和姓名分组",
          "code": "GROUP BY u.id, u.name"
        },
        {
          "text": "把 LEFT JOIN 改成 INNER JOIN",
          "code": "INNER JOIN orders o ON o.user_id = u.id"
        }
      ],
      "answer": 2,
      "explain": "SELECT 里有聚合 COUNT，又输出普通列，必须按普通列分组。GROUP BY u.id, u.name 才能每组算订单数。改 INNER JOIN 会丢掉没有订单的用户；COUNT(DISTINCT u.id) 数的是用户不是订单；SELECT DISTINCT 不能替代 GROUP BY。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-01",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 1",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "给两个表都加 777 权限"
        }
      ],
      "answer": 1,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-02",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 2",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        }
      ],
      "answer": 3,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-03",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 3",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        }
      ],
      "answer": 3,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-04",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 4",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        }
      ],
      "answer": 3,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-05",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 5",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        }
      ],
      "answer": 3,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-06",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 6",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        }
      ],
      "answer": 1,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-07",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 7",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        }
      ],
      "answer": 2,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-08",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 8",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        }
      ],
      "answer": 2,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-09",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 9",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        }
      ],
      "answer": 2,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-10",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 10",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        }
      ],
      "answer": 2,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-11",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 11",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        }
      ],
      "answer": 2,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-12",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 12",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "给两个表都加 777 权限"
        }
      ],
      "answer": 2,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-13",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 13",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        }
      ],
      "answer": 2,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-14",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 14",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        }
      ],
      "answer": 0,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-15",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 15",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        }
      ],
      "answer": 1,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-16",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 16",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        }
      ],
      "answer": 2,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-17",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 17",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        }
      ],
      "answer": 0,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-18",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 18",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        }
      ],
      "answer": 3,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-19",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 19",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "给两个表都加 777 权限"
        }
      ],
      "answer": 1,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-20",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 20",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "给两个表都加 777 权限"
        }
      ],
      "answer": 1,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-21",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 21",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        }
      ],
      "answer": 3,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-22",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 22",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        }
      ],
      "answer": 1,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-23",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 23",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        }
      ],
      "answer": 0,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-24",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 24",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        }
      ],
      "answer": 1,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-25",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 25",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        }
      ],
      "answer": 1,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-26",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 26",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        }
      ],
      "answer": 1,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-27",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 27",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "给两个表都加 777 权限"
        }
      ],
      "answer": 1,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-28",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 28",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        }
      ],
      "answer": 2,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-29",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 29",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        },
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        }
      ],
      "answer": 3,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-database-debug-database-debug-2-30",
      "subject": "database",
      "type": "debug",
      "points": 0.1,
      "title": "两个事务为什么互相等锁？ · 变式 30",
      "prompt": "转账事务 A 先锁账户 1 再锁 2，事务 B 先锁 2 再锁 1，频繁死锁。最有效的修复是？",
      "code": "-- A\nUPDATE accounts SET balance=balance-10 WHERE id=1;\nUPDATE accounts SET balance=balance+10 WHERE id=2;\n-- B\nUPDATE accounts SET balance=balance-10 WHERE id=2;\nUPDATE accounts SET balance=balance+10 WHERE id=1;",
      "options": [
        {
          "text": "给两个表都加 777 权限"
        },
        {
          "text": "两个事务都按账户 id 升序加锁",
          "code": "UPDATE ... WHERE id IN (1,2) ORDER BY id;"
        },
        {
          "text": "把事务隔离级别降到 Read Uncommitted"
        },
        {
          "text": "把死锁异常全部 catch 后忽略"
        }
      ],
      "answer": 1,
      "explain": "死锁来自相反的加锁顺序。统一按 id 升序（或一次性按顺序）加锁可以打破循环等待；降隔离级别、权限和吞异常都不解决锁顺序。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-01",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "事务边界放在哪一层？ · 变式 1",
      "prompt": "Controller / Service / Repository 分层中，一个“转账”用例的事务边界通常放在哪一层？",
      "options": [
        {
          "text": "前端请求层，失败时再重试"
        },
        {
          "text": "Controller，因为它是 HTTP 入口"
        },
        {
          "text": "Service，因为它组合一个完整业务用例"
        },
        {
          "text": "Repository 的每个方法各开一个事务"
        }
      ],
      "answer": 2,
      "explain": "事务要覆盖一个完整业务动作。Service 负责组合多个 Repository 操作，因此在 Service 边界开事务最合适；Controller 只管 HTTP，Repository 单方法事务会让转账拆成两个独立事务。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-02",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "事务边界放在哪一层？ · 变式 2",
      "prompt": "Controller / Service / Repository 分层中，一个“转账”用例的事务边界通常放在哪一层？",
      "options": [
        {
          "text": "前端请求层，失败时再重试"
        },
        {
          "text": "Controller，因为它是 HTTP 入口"
        },
        {
          "text": "Service，因为它组合一个完整业务用例"
        },
        {
          "text": "Repository 的每个方法各开一个事务"
        }
      ],
      "answer": 2,
      "explain": "事务要覆盖一个完整业务动作。Service 负责组合多个 Repository 操作，因此在 Service 边界开事务最合适；Controller 只管 HTTP，Repository 单方法事务会让转账拆成两个独立事务。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-03",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "事务边界放在哪一层？ · 变式 3",
      "prompt": "Controller / Service / Repository 分层中，一个“转账”用例的事务边界通常放在哪一层？",
      "options": [
        {
          "text": "Service，因为它组合一个完整业务用例"
        },
        {
          "text": "Controller，因为它是 HTTP 入口"
        },
        {
          "text": "Repository 的每个方法各开一个事务"
        },
        {
          "text": "前端请求层，失败时再重试"
        }
      ],
      "answer": 0,
      "explain": "事务要覆盖一个完整业务动作。Service 负责组合多个 Repository 操作，因此在 Service 边界开事务最合适；Controller 只管 HTTP，Repository 单方法事务会让转账拆成两个独立事务。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-04",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "事务边界放在哪一层？ · 变式 4",
      "prompt": "Controller / Service / Repository 分层中，一个“转账”用例的事务边界通常放在哪一层？",
      "options": [
        {
          "text": "Repository 的每个方法各开一个事务"
        },
        {
          "text": "前端请求层，失败时再重试"
        },
        {
          "text": "Service，因为它组合一个完整业务用例"
        },
        {
          "text": "Controller，因为它是 HTTP 入口"
        }
      ],
      "answer": 2,
      "explain": "事务要覆盖一个完整业务动作。Service 负责组合多个 Repository 操作，因此在 Service 边界开事务最合适；Controller 只管 HTTP，Repository 单方法事务会让转账拆成两个独立事务。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-05",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "事务边界放在哪一层？ · 变式 5",
      "prompt": "Controller / Service / Repository 分层中，一个“转账”用例的事务边界通常放在哪一层？",
      "options": [
        {
          "text": "Repository 的每个方法各开一个事务"
        },
        {
          "text": "前端请求层，失败时再重试"
        },
        {
          "text": "Controller，因为它是 HTTP 入口"
        },
        {
          "text": "Service，因为它组合一个完整业务用例"
        }
      ],
      "answer": 3,
      "explain": "事务要覆盖一个完整业务动作。Service 负责组合多个 Repository 操作，因此在 Service 边界开事务最合适；Controller 只管 HTTP，Repository 单方法事务会让转账拆成两个独立事务。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-06",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "事务边界放在哪一层？ · 变式 6",
      "prompt": "Controller / Service / Repository 分层中，一个“转账”用例的事务边界通常放在哪一层？",
      "options": [
        {
          "text": "Repository 的每个方法各开一个事务"
        },
        {
          "text": "Service，因为它组合一个完整业务用例"
        },
        {
          "text": "Controller，因为它是 HTTP 入口"
        },
        {
          "text": "前端请求层，失败时再重试"
        }
      ],
      "answer": 1,
      "explain": "事务要覆盖一个完整业务动作。Service 负责组合多个 Repository 操作，因此在 Service 边界开事务最合适；Controller 只管 HTTP，Repository 单方法事务会让转账拆成两个独立事务。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-07",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "事务边界放在哪一层？ · 变式 7",
      "prompt": "Controller / Service / Repository 分层中，一个“转账”用例的事务边界通常放在哪一层？",
      "options": [
        {
          "text": "Controller，因为它是 HTTP 入口"
        },
        {
          "text": "Repository 的每个方法各开一个事务"
        },
        {
          "text": "Service，因为它组合一个完整业务用例"
        },
        {
          "text": "前端请求层，失败时再重试"
        }
      ],
      "answer": 2,
      "explain": "事务要覆盖一个完整业务动作。Service 负责组合多个 Repository 操作，因此在 Service 边界开事务最合适；Controller 只管 HTTP，Repository 单方法事务会让转账拆成两个独立事务。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-08",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "事务边界放在哪一层？ · 变式 8",
      "prompt": "Controller / Service / Repository 分层中，一个“转账”用例的事务边界通常放在哪一层？",
      "options": [
        {
          "text": "Repository 的每个方法各开一个事务"
        },
        {
          "text": "Service，因为它组合一个完整业务用例"
        },
        {
          "text": "前端请求层，失败时再重试"
        },
        {
          "text": "Controller，因为它是 HTTP 入口"
        }
      ],
      "answer": 1,
      "explain": "事务要覆盖一个完整业务动作。Service 负责组合多个 Repository 操作，因此在 Service 边界开事务最合适；Controller 只管 HTTP，Repository 单方法事务会让转账拆成两个独立事务。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-09",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "事务边界放在哪一层？ · 变式 9",
      "prompt": "Controller / Service / Repository 分层中，一个“转账”用例的事务边界通常放在哪一层？",
      "options": [
        {
          "text": "Repository 的每个方法各开一个事务"
        },
        {
          "text": "Service，因为它组合一个完整业务用例"
        },
        {
          "text": "前端请求层，失败时再重试"
        },
        {
          "text": "Controller，因为它是 HTTP 入口"
        }
      ],
      "answer": 1,
      "explain": "事务要覆盖一个完整业务动作。Service 负责组合多个 Repository 操作，因此在 Service 边界开事务最合适；Controller 只管 HTTP，Repository 单方法事务会让转账拆成两个独立事务。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-10",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "事务边界放在哪一层？ · 变式 10",
      "prompt": "Controller / Service / Repository 分层中，一个“转账”用例的事务边界通常放在哪一层？",
      "options": [
        {
          "text": "Repository 的每个方法各开一个事务"
        },
        {
          "text": "前端请求层，失败时再重试"
        },
        {
          "text": "Service，因为它组合一个完整业务用例"
        },
        {
          "text": "Controller，因为它是 HTTP 入口"
        }
      ],
      "answer": 2,
      "explain": "事务要覆盖一个完整业务动作。Service 负责组合多个 Repository 操作，因此在 Service 边界开事务最合适；Controller 只管 HTTP，Repository 单方法事务会让转账拆成两个独立事务。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-2-01",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "支付接口重试怎么防重复扣款？ · 变式 1",
      "prompt": "客户端超时后会重试同一个支付请求，服务端应优先采用哪种机制？",
      "options": [
        {
          "text": "幂等键 + 唯一约束/去重表"
        },
        {
          "text": "让客户端不要重试"
        },
        {
          "text": "每次重试都新建订单"
        },
        {
          "text": "把接口改成 GET"
        }
      ],
      "answer": 0,
      "explain": "网络超时不代表服务端没处理。客户端带同一个幂等键，服务端用唯一约束或去重表保证只处理一次；禁止重试不现实，GET 改语义更危险。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-2-02",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "支付接口重试怎么防重复扣款？ · 变式 2",
      "prompt": "客户端超时后会重试同一个支付请求，服务端应优先采用哪种机制？",
      "options": [
        {
          "text": "每次重试都新建订单"
        },
        {
          "text": "把接口改成 GET"
        },
        {
          "text": "幂等键 + 唯一约束/去重表"
        },
        {
          "text": "让客户端不要重试"
        }
      ],
      "answer": 2,
      "explain": "网络超时不代表服务端没处理。客户端带同一个幂等键，服务端用唯一约束或去重表保证只处理一次；禁止重试不现实，GET 改语义更危险。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-2-03",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "支付接口重试怎么防重复扣款？ · 变式 3",
      "prompt": "客户端超时后会重试同一个支付请求，服务端应优先采用哪种机制？",
      "options": [
        {
          "text": "幂等键 + 唯一约束/去重表"
        },
        {
          "text": "每次重试都新建订单"
        },
        {
          "text": "把接口改成 GET"
        },
        {
          "text": "让客户端不要重试"
        }
      ],
      "answer": 0,
      "explain": "网络超时不代表服务端没处理。客户端带同一个幂等键，服务端用唯一约束或去重表保证只处理一次；禁止重试不现实，GET 改语义更危险。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-2-04",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "支付接口重试怎么防重复扣款？ · 变式 4",
      "prompt": "客户端超时后会重试同一个支付请求，服务端应优先采用哪种机制？",
      "options": [
        {
          "text": "幂等键 + 唯一约束/去重表"
        },
        {
          "text": "把接口改成 GET"
        },
        {
          "text": "每次重试都新建订单"
        },
        {
          "text": "让客户端不要重试"
        }
      ],
      "answer": 0,
      "explain": "网络超时不代表服务端没处理。客户端带同一个幂等键，服务端用唯一约束或去重表保证只处理一次；禁止重试不现实，GET 改语义更危险。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-2-05",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "支付接口重试怎么防重复扣款？ · 变式 5",
      "prompt": "客户端超时后会重试同一个支付请求，服务端应优先采用哪种机制？",
      "options": [
        {
          "text": "幂等键 + 唯一约束/去重表"
        },
        {
          "text": "每次重试都新建订单"
        },
        {
          "text": "把接口改成 GET"
        },
        {
          "text": "让客户端不要重试"
        }
      ],
      "answer": 0,
      "explain": "网络超时不代表服务端没处理。客户端带同一个幂等键，服务端用唯一约束或去重表保证只处理一次；禁止重试不现实，GET 改语义更危险。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-2-06",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "支付接口重试怎么防重复扣款？ · 变式 6",
      "prompt": "客户端超时后会重试同一个支付请求，服务端应优先采用哪种机制？",
      "options": [
        {
          "text": "每次重试都新建订单"
        },
        {
          "text": "让客户端不要重试"
        },
        {
          "text": "把接口改成 GET"
        },
        {
          "text": "幂等键 + 唯一约束/去重表"
        }
      ],
      "answer": 3,
      "explain": "网络超时不代表服务端没处理。客户端带同一个幂等键，服务端用唯一约束或去重表保证只处理一次；禁止重试不现实，GET 改语义更危险。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-2-07",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "支付接口重试怎么防重复扣款？ · 变式 7",
      "prompt": "客户端超时后会重试同一个支付请求，服务端应优先采用哪种机制？",
      "options": [
        {
          "text": "幂等键 + 唯一约束/去重表"
        },
        {
          "text": "把接口改成 GET"
        },
        {
          "text": "让客户端不要重试"
        },
        {
          "text": "每次重试都新建订单"
        }
      ],
      "answer": 0,
      "explain": "网络超时不代表服务端没处理。客户端带同一个幂等键，服务端用唯一约束或去重表保证只处理一次；禁止重试不现实，GET 改语义更危险。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-2-08",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "支付接口重试怎么防重复扣款？ · 变式 8",
      "prompt": "客户端超时后会重试同一个支付请求，服务端应优先采用哪种机制？",
      "options": [
        {
          "text": "把接口改成 GET"
        },
        {
          "text": "每次重试都新建订单"
        },
        {
          "text": "让客户端不要重试"
        },
        {
          "text": "幂等键 + 唯一约束/去重表"
        }
      ],
      "answer": 3,
      "explain": "网络超时不代表服务端没处理。客户端带同一个幂等键，服务端用唯一约束或去重表保证只处理一次；禁止重试不现实，GET 改语义更危险。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-2-09",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "支付接口重试怎么防重复扣款？ · 变式 9",
      "prompt": "客户端超时后会重试同一个支付请求，服务端应优先采用哪种机制？",
      "options": [
        {
          "text": "幂等键 + 唯一约束/去重表"
        },
        {
          "text": "把接口改成 GET"
        },
        {
          "text": "让客户端不要重试"
        },
        {
          "text": "每次重试都新建订单"
        }
      ],
      "answer": 0,
      "explain": "网络超时不代表服务端没处理。客户端带同一个幂等键，服务端用唯一约束或去重表保证只处理一次；禁止重试不现实，GET 改语义更危险。"
    },
    {
      "id": "z146-fs-backend-choice-backend-choice-2-10",
      "subject": "backend",
      "type": "choice",
      "points": 0.1,
      "title": "支付接口重试怎么防重复扣款？ · 变式 10",
      "prompt": "客户端超时后会重试同一个支付请求，服务端应优先采用哪种机制？",
      "options": [
        {
          "text": "每次重试都新建订单"
        },
        {
          "text": "把接口改成 GET"
        },
        {
          "text": "让客户端不要重试"
        },
        {
          "text": "幂等键 + 唯一约束/去重表"
        }
      ],
      "answer": 3,
      "explain": "网络超时不代表服务端没处理。客户端带同一个幂等键，服务端用唯一约束或去重表保证只处理一次；禁止重试不现实，GET 改语义更危险。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-01",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "实时追日志并只看错误 · 变式 1",
      "prompt": "测试环境刚重启，logs/app.log 仍在写入。你想持续看新增日志，并只筛出 error 行，选哪条？",
      "options": [
        {
          "text": "只看文件开头 100 行",
          "code": "head -n 100 logs/app.log"
        },
        {
          "text": "跟踪末尾 100 行并筛 error",
          "code": "tail -n 100 -f logs/app.log | grep -i error"
        },
        {
          "text": "把整个日志一次打印",
          "code": "cat logs/app.log"
        },
        {
          "text": "删除旧日志重新开始",
          "code": "rm logs/app.log"
        }
      ],
      "answer": 1,
      "explain": "tail -f 持续跟踪末尾新增内容，-n 100 先给上下文，管道到 grep -i error 只保留错误行；cat/head 不会持续跟踪，rm 会破坏现场。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-02",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "实时追日志并只看错误 · 变式 2",
      "prompt": "测试环境刚重启，logs/app.log 仍在写入。你想持续看新增日志，并只筛出 error 行，选哪条？",
      "options": [
        {
          "text": "只看文件开头 100 行",
          "code": "head -n 100 logs/app.log"
        },
        {
          "text": "把整个日志一次打印",
          "code": "cat logs/app.log"
        },
        {
          "text": "删除旧日志重新开始",
          "code": "rm logs/app.log"
        },
        {
          "text": "跟踪末尾 100 行并筛 error",
          "code": "tail -n 100 -f logs/app.log | grep -i error"
        }
      ],
      "answer": 3,
      "explain": "tail -f 持续跟踪末尾新增内容，-n 100 先给上下文，管道到 grep -i error 只保留错误行；cat/head 不会持续跟踪，rm 会破坏现场。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-03",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "实时追日志并只看错误 · 变式 3",
      "prompt": "测试环境刚重启，logs/app.log 仍在写入。你想持续看新增日志，并只筛出 error 行，选哪条？",
      "options": [
        {
          "text": "跟踪末尾 100 行并筛 error",
          "code": "tail -n 100 -f logs/app.log | grep -i error"
        },
        {
          "text": "删除旧日志重新开始",
          "code": "rm logs/app.log"
        },
        {
          "text": "把整个日志一次打印",
          "code": "cat logs/app.log"
        },
        {
          "text": "只看文件开头 100 行",
          "code": "head -n 100 logs/app.log"
        }
      ],
      "answer": 0,
      "explain": "tail -f 持续跟踪末尾新增内容，-n 100 先给上下文，管道到 grep -i error 只保留错误行；cat/head 不会持续跟踪，rm 会破坏现场。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-04",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "实时追日志并只看错误 · 变式 4",
      "prompt": "测试环境刚重启，logs/app.log 仍在写入。你想持续看新增日志，并只筛出 error 行，选哪条？",
      "options": [
        {
          "text": "把整个日志一次打印",
          "code": "cat logs/app.log"
        },
        {
          "text": "删除旧日志重新开始",
          "code": "rm logs/app.log"
        },
        {
          "text": "只看文件开头 100 行",
          "code": "head -n 100 logs/app.log"
        },
        {
          "text": "跟踪末尾 100 行并筛 error",
          "code": "tail -n 100 -f logs/app.log | grep -i error"
        }
      ],
      "answer": 3,
      "explain": "tail -f 持续跟踪末尾新增内容，-n 100 先给上下文，管道到 grep -i error 只保留错误行；cat/head 不会持续跟踪，rm 会破坏现场。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-05",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "实时追日志并只看错误 · 变式 5",
      "prompt": "测试环境刚重启，logs/app.log 仍在写入。你想持续看新增日志，并只筛出 error 行，选哪条？",
      "options": [
        {
          "text": "删除旧日志重新开始",
          "code": "rm logs/app.log"
        },
        {
          "text": "跟踪末尾 100 行并筛 error",
          "code": "tail -n 100 -f logs/app.log | grep -i error"
        },
        {
          "text": "只看文件开头 100 行",
          "code": "head -n 100 logs/app.log"
        },
        {
          "text": "把整个日志一次打印",
          "code": "cat logs/app.log"
        }
      ],
      "answer": 1,
      "explain": "tail -f 持续跟踪末尾新增内容，-n 100 先给上下文，管道到 grep -i error 只保留错误行；cat/head 不会持续跟踪，rm 会破坏现场。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-06",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "实时追日志并只看错误 · 变式 6",
      "prompt": "测试环境刚重启，logs/app.log 仍在写入。你想持续看新增日志，并只筛出 error 行，选哪条？",
      "options": [
        {
          "text": "只看文件开头 100 行",
          "code": "head -n 100 logs/app.log"
        },
        {
          "text": "把整个日志一次打印",
          "code": "cat logs/app.log"
        },
        {
          "text": "删除旧日志重新开始",
          "code": "rm logs/app.log"
        },
        {
          "text": "跟踪末尾 100 行并筛 error",
          "code": "tail -n 100 -f logs/app.log | grep -i error"
        }
      ],
      "answer": 3,
      "explain": "tail -f 持续跟踪末尾新增内容，-n 100 先给上下文，管道到 grep -i error 只保留错误行；cat/head 不会持续跟踪，rm 会破坏现场。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-07",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "实时追日志并只看错误 · 变式 7",
      "prompt": "测试环境刚重启，logs/app.log 仍在写入。你想持续看新增日志，并只筛出 error 行，选哪条？",
      "options": [
        {
          "text": "跟踪末尾 100 行并筛 error",
          "code": "tail -n 100 -f logs/app.log | grep -i error"
        },
        {
          "text": "删除旧日志重新开始",
          "code": "rm logs/app.log"
        },
        {
          "text": "只看文件开头 100 行",
          "code": "head -n 100 logs/app.log"
        },
        {
          "text": "把整个日志一次打印",
          "code": "cat logs/app.log"
        }
      ],
      "answer": 0,
      "explain": "tail -f 持续跟踪末尾新增内容，-n 100 先给上下文，管道到 grep -i error 只保留错误行；cat/head 不会持续跟踪，rm 会破坏现场。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-08",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "实时追日志并只看错误 · 变式 8",
      "prompt": "测试环境刚重启，logs/app.log 仍在写入。你想持续看新增日志，并只筛出 error 行，选哪条？",
      "options": [
        {
          "text": "删除旧日志重新开始",
          "code": "rm logs/app.log"
        },
        {
          "text": "跟踪末尾 100 行并筛 error",
          "code": "tail -n 100 -f logs/app.log | grep -i error"
        },
        {
          "text": "只看文件开头 100 行",
          "code": "head -n 100 logs/app.log"
        },
        {
          "text": "把整个日志一次打印",
          "code": "cat logs/app.log"
        }
      ],
      "answer": 1,
      "explain": "tail -f 持续跟踪末尾新增内容，-n 100 先给上下文，管道到 grep -i error 只保留错误行；cat/head 不会持续跟踪，rm 会破坏现场。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-09",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "实时追日志并只看错误 · 变式 9",
      "prompt": "测试环境刚重启，logs/app.log 仍在写入。你想持续看新增日志，并只筛出 error 行，选哪条？",
      "options": [
        {
          "text": "跟踪末尾 100 行并筛 error",
          "code": "tail -n 100 -f logs/app.log | grep -i error"
        },
        {
          "text": "只看文件开头 100 行",
          "code": "head -n 100 logs/app.log"
        },
        {
          "text": "删除旧日志重新开始",
          "code": "rm logs/app.log"
        },
        {
          "text": "把整个日志一次打印",
          "code": "cat logs/app.log"
        }
      ],
      "answer": 0,
      "explain": "tail -f 持续跟踪末尾新增内容，-n 100 先给上下文，管道到 grep -i error 只保留错误行；cat/head 不会持续跟踪，rm 会破坏现场。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-10",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "实时追日志并只看错误 · 变式 10",
      "prompt": "测试环境刚重启，logs/app.log 仍在写入。你想持续看新增日志，并只筛出 error 行，选哪条？",
      "options": [
        {
          "text": "把整个日志一次打印",
          "code": "cat logs/app.log"
        },
        {
          "text": "删除旧日志重新开始",
          "code": "rm logs/app.log"
        },
        {
          "text": "只看文件开头 100 行",
          "code": "head -n 100 logs/app.log"
        },
        {
          "text": "跟踪末尾 100 行并筛 error",
          "code": "tail -n 100 -f logs/app.log | grep -i error"
        }
      ],
      "answer": 3,
      "explain": "tail -f 持续跟踪末尾新增内容，-n 100 先给上下文，管道到 grep -i error 只保留错误行；cat/head 不会持续跟踪，rm 会破坏现场。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-2-01",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "带 JSON 调接口并看响应头 · 变式 1",
      "prompt": "想 POST 一个 JSON 并同时看到状态码和响应头，选哪条 curl？",
      "options": [
        {
          "text": "只看首页",
          "code": "curl http://localhost:3000/"
        },
        {
          "text": "发送 JSON 并显示响应头",
          "code": "curl -i -X POST http://localhost:3000/api/orders -H 'Content-Type: application/json' -d '{\"sku\":\"A1\"}'"
        },
        {
          "text": "只解析 DNS",
          "code": "dig localhost"
        },
        {
          "text": "只列容器",
          "code": "docker ps"
        }
      ],
      "answer": 1,
      "explain": "-i 输出响应头，-X POST 指定方法，-H 设置 Content-Type，-d 传 JSON 体，一条命令能同时验证请求和响应。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-2-02",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "带 JSON 调接口并看响应头 · 变式 2",
      "prompt": "想 POST 一个 JSON 并同时看到状态码和响应头，选哪条 curl？",
      "options": [
        {
          "text": "只看首页",
          "code": "curl http://localhost:3000/"
        },
        {
          "text": "发送 JSON 并显示响应头",
          "code": "curl -i -X POST http://localhost:3000/api/orders -H 'Content-Type: application/json' -d '{\"sku\":\"A1\"}'"
        },
        {
          "text": "只解析 DNS",
          "code": "dig localhost"
        },
        {
          "text": "只列容器",
          "code": "docker ps"
        }
      ],
      "answer": 1,
      "explain": "-i 输出响应头，-X POST 指定方法，-H 设置 Content-Type，-d 传 JSON 体，一条命令能同时验证请求和响应。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-2-03",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "带 JSON 调接口并看响应头 · 变式 3",
      "prompt": "想 POST 一个 JSON 并同时看到状态码和响应头，选哪条 curl？",
      "options": [
        {
          "text": "只列容器",
          "code": "docker ps"
        },
        {
          "text": "只看首页",
          "code": "curl http://localhost:3000/"
        },
        {
          "text": "发送 JSON 并显示响应头",
          "code": "curl -i -X POST http://localhost:3000/api/orders -H 'Content-Type: application/json' -d '{\"sku\":\"A1\"}'"
        },
        {
          "text": "只解析 DNS",
          "code": "dig localhost"
        }
      ],
      "answer": 2,
      "explain": "-i 输出响应头，-X POST 指定方法，-H 设置 Content-Type，-d 传 JSON 体，一条命令能同时验证请求和响应。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-2-04",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "带 JSON 调接口并看响应头 · 变式 4",
      "prompt": "想 POST 一个 JSON 并同时看到状态码和响应头，选哪条 curl？",
      "options": [
        {
          "text": "只列容器",
          "code": "docker ps"
        },
        {
          "text": "只解析 DNS",
          "code": "dig localhost"
        },
        {
          "text": "发送 JSON 并显示响应头",
          "code": "curl -i -X POST http://localhost:3000/api/orders -H 'Content-Type: application/json' -d '{\"sku\":\"A1\"}'"
        },
        {
          "text": "只看首页",
          "code": "curl http://localhost:3000/"
        }
      ],
      "answer": 2,
      "explain": "-i 输出响应头，-X POST 指定方法，-H 设置 Content-Type，-d 传 JSON 体，一条命令能同时验证请求和响应。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-2-05",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "带 JSON 调接口并看响应头 · 变式 5",
      "prompt": "想 POST 一个 JSON 并同时看到状态码和响应头，选哪条 curl？",
      "options": [
        {
          "text": "发送 JSON 并显示响应头",
          "code": "curl -i -X POST http://localhost:3000/api/orders -H 'Content-Type: application/json' -d '{\"sku\":\"A1\"}'"
        },
        {
          "text": "只列容器",
          "code": "docker ps"
        },
        {
          "text": "只看首页",
          "code": "curl http://localhost:3000/"
        },
        {
          "text": "只解析 DNS",
          "code": "dig localhost"
        }
      ],
      "answer": 0,
      "explain": "-i 输出响应头，-X POST 指定方法，-H 设置 Content-Type，-d 传 JSON 体，一条命令能同时验证请求和响应。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-2-06",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "带 JSON 调接口并看响应头 · 变式 6",
      "prompt": "想 POST 一个 JSON 并同时看到状态码和响应头，选哪条 curl？",
      "options": [
        {
          "text": "只列容器",
          "code": "docker ps"
        },
        {
          "text": "只解析 DNS",
          "code": "dig localhost"
        },
        {
          "text": "发送 JSON 并显示响应头",
          "code": "curl -i -X POST http://localhost:3000/api/orders -H 'Content-Type: application/json' -d '{\"sku\":\"A1\"}'"
        },
        {
          "text": "只看首页",
          "code": "curl http://localhost:3000/"
        }
      ],
      "answer": 2,
      "explain": "-i 输出响应头，-X POST 指定方法，-H 设置 Content-Type，-d 传 JSON 体，一条命令能同时验证请求和响应。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-2-07",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "带 JSON 调接口并看响应头 · 变式 7",
      "prompt": "想 POST 一个 JSON 并同时看到状态码和响应头，选哪条 curl？",
      "options": [
        {
          "text": "只看首页",
          "code": "curl http://localhost:3000/"
        },
        {
          "text": "只列容器",
          "code": "docker ps"
        },
        {
          "text": "只解析 DNS",
          "code": "dig localhost"
        },
        {
          "text": "发送 JSON 并显示响应头",
          "code": "curl -i -X POST http://localhost:3000/api/orders -H 'Content-Type: application/json' -d '{\"sku\":\"A1\"}'"
        }
      ],
      "answer": 3,
      "explain": "-i 输出响应头，-X POST 指定方法，-H 设置 Content-Type，-d 传 JSON 体，一条命令能同时验证请求和响应。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-2-08",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "带 JSON 调接口并看响应头 · 变式 8",
      "prompt": "想 POST 一个 JSON 并同时看到状态码和响应头，选哪条 curl？",
      "options": [
        {
          "text": "只解析 DNS",
          "code": "dig localhost"
        },
        {
          "text": "只列容器",
          "code": "docker ps"
        },
        {
          "text": "只看首页",
          "code": "curl http://localhost:3000/"
        },
        {
          "text": "发送 JSON 并显示响应头",
          "code": "curl -i -X POST http://localhost:3000/api/orders -H 'Content-Type: application/json' -d '{\"sku\":\"A1\"}'"
        }
      ],
      "answer": 3,
      "explain": "-i 输出响应头，-X POST 指定方法，-H 设置 Content-Type，-d 传 JSON 体，一条命令能同时验证请求和响应。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-2-09",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "带 JSON 调接口并看响应头 · 变式 9",
      "prompt": "想 POST 一个 JSON 并同时看到状态码和响应头，选哪条 curl？",
      "options": [
        {
          "text": "只列容器",
          "code": "docker ps"
        },
        {
          "text": "发送 JSON 并显示响应头",
          "code": "curl -i -X POST http://localhost:3000/api/orders -H 'Content-Type: application/json' -d '{\"sku\":\"A1\"}'"
        },
        {
          "text": "只看首页",
          "code": "curl http://localhost:3000/"
        },
        {
          "text": "只解析 DNS",
          "code": "dig localhost"
        }
      ],
      "answer": 1,
      "explain": "-i 输出响应头，-X POST 指定方法，-H 设置 Content-Type，-d 传 JSON 体，一条命令能同时验证请求和响应。"
    },
    {
      "id": "z146-fs-backend-command-backend-command-2-10",
      "subject": "backend",
      "type": "command",
      "points": 0.1,
      "title": "带 JSON 调接口并看响应头 · 变式 10",
      "prompt": "想 POST 一个 JSON 并同时看到状态码和响应头，选哪条 curl？",
      "options": [
        {
          "text": "发送 JSON 并显示响应头",
          "code": "curl -i -X POST http://localhost:3000/api/orders -H 'Content-Type: application/json' -d '{\"sku\":\"A1\"}'"
        },
        {
          "text": "只解析 DNS",
          "code": "dig localhost"
        },
        {
          "text": "只列容器",
          "code": "docker ps"
        },
        {
          "text": "只看首页",
          "code": "curl http://localhost:3000/"
        }
      ],
      "answer": 0,
      "explain": "-i 输出响应头，-X POST 指定方法，-H 设置 Content-Type，-d 传 JSON 体，一条命令能同时验证请求和响应。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-01",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 1",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        }
      ],
      "answer": 1,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-02",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 2",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        }
      ],
      "answer": 3,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-03",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 3",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        }
      ],
      "answer": 2,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-04",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 4",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        }
      ],
      "answer": 1,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-05",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 5",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        }
      ],
      "answer": 2,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-06",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 6",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        }
      ],
      "answer": 1,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-07",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 7",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        }
      ],
      "answer": 0,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-08",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 8",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        }
      ],
      "answer": 3,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-09",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 9",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        }
      ],
      "answer": 3,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-10",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 10",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        }
      ],
      "answer": 0,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-11",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 11",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        }
      ],
      "answer": 1,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-12",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 12",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        }
      ],
      "answer": 3,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-13",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 13",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        }
      ],
      "answer": 1,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-14",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 14",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        }
      ],
      "answer": 0,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-15",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 15",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        }
      ],
      "answer": 1,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-16",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 16",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        }
      ],
      "answer": 2,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-17",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 17",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        }
      ],
      "answer": 2,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-18",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 18",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        }
      ],
      "answer": 1,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-19",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 19",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        }
      ],
      "answer": 1,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-20",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 20",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        }
      ],
      "answer": 1,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-21",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 21",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        }
      ],
      "answer": 1,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-22",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 22",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        }
      ],
      "answer": 1,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-23",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 23",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        }
      ],
      "answer": 3,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-24",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 24",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        }
      ],
      "answer": 2,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-25",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 25",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        }
      ],
      "answer": 0,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-26",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 26",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        }
      ],
      "answer": 3,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-27",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 27",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        }
      ],
      "answer": 3,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-28",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 28",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        }
      ],
      "answer": 1,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-29",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 29",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        }
      ],
      "answer": 3,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-30",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "接口为什么返回 200 空响应？ · 变式 30",
      "prompt": "找不到用户时接口返回 200 空响应，而且把 password 字段也序列化出去了。选最合适的修复。",
      "code": "@GetMapping(\"/users/{id}\")\npublic User getUser(@PathVariable Long id) {\n    return userRepository.findById(id).orElse(null);\n}",
      "options": [
        {
          "text": "加跨域配置",
          "code": "@CrossOrigin"
        },
        {
          "text": "找不到时返回 404，并用 DTO 只输出允许字段",
          "code": "return userRepository.findById(id)\n    .map(UserDto::from)\n    .map(ResponseEntity::ok)\n    .orElseGet(() -> ResponseEntity.notFound().build());"
        },
        {
          "text": "把 Long 改成 String",
          "code": "@PathVariable String id"
        },
        {
          "text": "只加只读事务",
          "code": "@Transactional(readOnly = true)"
        }
      ],
      "answer": 1,
      "explain": "orElse(null) 会让 Spring 返回 200 + 空 body，语义应该是 404。直接返回实体还会把 password 等内部字段带出去，DTO 才能控制输出。跨域、参数类型、只读事务都不解决这两个问题。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-01",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 1",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        }
      ],
      "answer": 2,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-02",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 2",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        }
      ],
      "answer": 1,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-03",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 3",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        }
      ],
      "answer": 2,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-04",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 4",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        }
      ],
      "answer": 0,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-05",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 5",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        }
      ],
      "answer": 3,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-06",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 6",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        }
      ],
      "answer": 1,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-07",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 7",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        }
      ],
      "answer": 3,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-08",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 8",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        }
      ],
      "answer": 3,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-09",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 9",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        }
      ],
      "answer": 3,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-10",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 10",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        }
      ],
      "answer": 0,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-11",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 11",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        }
      ],
      "answer": 1,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-12",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 12",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        }
      ],
      "answer": 0,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-13",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 13",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        }
      ],
      "answer": 3,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-14",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 14",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        }
      ],
      "answer": 1,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-15",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 15",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        }
      ],
      "answer": 1,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-16",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 16",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        }
      ],
      "answer": 1,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-17",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 17",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        }
      ],
      "answer": 1,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-18",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 18",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        }
      ],
      "answer": 3,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-19",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 19",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        }
      ],
      "answer": 1,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-20",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 20",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        }
      ],
      "answer": 2,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-21",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 21",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        }
      ],
      "answer": 0,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-22",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 22",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        }
      ],
      "answer": 1,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-23",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 23",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        }
      ],
      "answer": 0,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-24",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 24",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        }
      ],
      "answer": 1,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-25",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 25",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        }
      ],
      "answer": 0,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-26",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 26",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        }
      ],
      "answer": 3,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-27",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 27",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        }
      ],
      "answer": 3,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-28",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 28",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        },
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        }
      ],
      "answer": 1,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-29",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 29",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        }
      ],
      "answer": 0,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-backend-debug-backend-debug-2-30",
      "subject": "backend",
      "type": "debug",
      "points": 0.1,
      "title": "req.body 为什么是 undefined？ · 变式 30",
      "prompt": "Express 的 POST /users 收到请求但 req.body 为 undefined。看代码，选正确修复。",
      "code": "const express = require(\"express\");\nconst app = express();\napp.post(\"/users\", (req, res) => {\n  console.log(req.body);\n  res.json({ ok: true });\n});",
      "options": [
        {
          "text": "在路由前注册 JSON 解析中间件",
          "code": "app.use(express.json());"
        },
        {
          "text": "给 express 加 777 权限",
          "code": "chmod -R 777 node_modules"
        },
        {
          "text": "删掉 res.json",
          "code": "// res.json({ ok: true })"
        },
        {
          "text": "把 POST 改成 GET",
          "code": "app.get(\"/users\", ...)"
        }
      ],
      "answer": 0,
      "explain": "Express 默认不解析 JSON 请求体，必须在路由前 app.use(express.json())；改 GET、权限和删响应都不解决 body 解析。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-01",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免旧请求覆盖新状态？ · 变式 1",
      "prompt": "React 的 effect 里连续发请求，旧响应可能晚到并覆盖新结果。最合适的处理是？",
      "options": [
        {
          "text": "用 setTimeout(0) 延后请求"
        },
        {
          "text": "用 AbortController，在 effect cleanup 中取消旧请求"
        },
        {
          "text": "用 useMemo 包住 fetch"
        },
        {
          "text": "把结果缓存到 localStorage"
        }
      ],
      "answer": 1,
      "explain": "竞态需要让旧请求失效。effect cleanup 里 abort 旧请求，能从源头阻止旧响应落地。useMemo 不是异步副作用容器；setTimeout 不保证顺序；localStorage 只是存储，不能取消在途请求。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-02",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免旧请求覆盖新状态？ · 变式 2",
      "prompt": "React 的 effect 里连续发请求，旧响应可能晚到并覆盖新结果。最合适的处理是？",
      "options": [
        {
          "text": "用 setTimeout(0) 延后请求"
        },
        {
          "text": "用 useMemo 包住 fetch"
        },
        {
          "text": "把结果缓存到 localStorage"
        },
        {
          "text": "用 AbortController，在 effect cleanup 中取消旧请求"
        }
      ],
      "answer": 3,
      "explain": "竞态需要让旧请求失效。effect cleanup 里 abort 旧请求，能从源头阻止旧响应落地。useMemo 不是异步副作用容器；setTimeout 不保证顺序；localStorage 只是存储，不能取消在途请求。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-03",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免旧请求覆盖新状态？ · 变式 3",
      "prompt": "React 的 effect 里连续发请求，旧响应可能晚到并覆盖新结果。最合适的处理是？",
      "options": [
        {
          "text": "用 AbortController，在 effect cleanup 中取消旧请求"
        },
        {
          "text": "把结果缓存到 localStorage"
        },
        {
          "text": "用 useMemo 包住 fetch"
        },
        {
          "text": "用 setTimeout(0) 延后请求"
        }
      ],
      "answer": 0,
      "explain": "竞态需要让旧请求失效。effect cleanup 里 abort 旧请求，能从源头阻止旧响应落地。useMemo 不是异步副作用容器；setTimeout 不保证顺序；localStorage 只是存储，不能取消在途请求。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-04",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免旧请求覆盖新状态？ · 变式 4",
      "prompt": "React 的 effect 里连续发请求，旧响应可能晚到并覆盖新结果。最合适的处理是？",
      "options": [
        {
          "text": "用 useMemo 包住 fetch"
        },
        {
          "text": "把结果缓存到 localStorage"
        },
        {
          "text": "用 setTimeout(0) 延后请求"
        },
        {
          "text": "用 AbortController，在 effect cleanup 中取消旧请求"
        }
      ],
      "answer": 3,
      "explain": "竞态需要让旧请求失效。effect cleanup 里 abort 旧请求，能从源头阻止旧响应落地。useMemo 不是异步副作用容器；setTimeout 不保证顺序；localStorage 只是存储，不能取消在途请求。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-05",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免旧请求覆盖新状态？ · 变式 5",
      "prompt": "React 的 effect 里连续发请求，旧响应可能晚到并覆盖新结果。最合适的处理是？",
      "options": [
        {
          "text": "把结果缓存到 localStorage"
        },
        {
          "text": "用 AbortController，在 effect cleanup 中取消旧请求"
        },
        {
          "text": "用 setTimeout(0) 延后请求"
        },
        {
          "text": "用 useMemo 包住 fetch"
        }
      ],
      "answer": 1,
      "explain": "竞态需要让旧请求失效。effect cleanup 里 abort 旧请求，能从源头阻止旧响应落地。useMemo 不是异步副作用容器；setTimeout 不保证顺序；localStorage 只是存储，不能取消在途请求。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-06",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免旧请求覆盖新状态？ · 变式 6",
      "prompt": "React 的 effect 里连续发请求，旧响应可能晚到并覆盖新结果。最合适的处理是？",
      "options": [
        {
          "text": "用 setTimeout(0) 延后请求"
        },
        {
          "text": "用 useMemo 包住 fetch"
        },
        {
          "text": "把结果缓存到 localStorage"
        },
        {
          "text": "用 AbortController，在 effect cleanup 中取消旧请求"
        }
      ],
      "answer": 3,
      "explain": "竞态需要让旧请求失效。effect cleanup 里 abort 旧请求，能从源头阻止旧响应落地。useMemo 不是异步副作用容器；setTimeout 不保证顺序；localStorage 只是存储，不能取消在途请求。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-07",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免旧请求覆盖新状态？ · 变式 7",
      "prompt": "React 的 effect 里连续发请求，旧响应可能晚到并覆盖新结果。最合适的处理是？",
      "options": [
        {
          "text": "用 AbortController，在 effect cleanup 中取消旧请求"
        },
        {
          "text": "把结果缓存到 localStorage"
        },
        {
          "text": "用 setTimeout(0) 延后请求"
        },
        {
          "text": "用 useMemo 包住 fetch"
        }
      ],
      "answer": 0,
      "explain": "竞态需要让旧请求失效。effect cleanup 里 abort 旧请求，能从源头阻止旧响应落地。useMemo 不是异步副作用容器；setTimeout 不保证顺序；localStorage 只是存储，不能取消在途请求。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-08",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免旧请求覆盖新状态？ · 变式 8",
      "prompt": "React 的 effect 里连续发请求，旧响应可能晚到并覆盖新结果。最合适的处理是？",
      "options": [
        {
          "text": "把结果缓存到 localStorage"
        },
        {
          "text": "用 AbortController，在 effect cleanup 中取消旧请求"
        },
        {
          "text": "用 setTimeout(0) 延后请求"
        },
        {
          "text": "用 useMemo 包住 fetch"
        }
      ],
      "answer": 1,
      "explain": "竞态需要让旧请求失效。effect cleanup 里 abort 旧请求，能从源头阻止旧响应落地。useMemo 不是异步副作用容器；setTimeout 不保证顺序；localStorage 只是存储，不能取消在途请求。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-09",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免旧请求覆盖新状态？ · 变式 9",
      "prompt": "React 的 effect 里连续发请求，旧响应可能晚到并覆盖新结果。最合适的处理是？",
      "options": [
        {
          "text": "用 AbortController，在 effect cleanup 中取消旧请求"
        },
        {
          "text": "用 setTimeout(0) 延后请求"
        },
        {
          "text": "把结果缓存到 localStorage"
        },
        {
          "text": "用 useMemo 包住 fetch"
        }
      ],
      "answer": 0,
      "explain": "竞态需要让旧请求失效。effect cleanup 里 abort 旧请求，能从源头阻止旧响应落地。useMemo 不是异步副作用容器；setTimeout 不保证顺序；localStorage 只是存储，不能取消在途请求。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-10",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免旧请求覆盖新状态？ · 变式 10",
      "prompt": "React 的 effect 里连续发请求，旧响应可能晚到并覆盖新结果。最合适的处理是？",
      "options": [
        {
          "text": "用 useMemo 包住 fetch"
        },
        {
          "text": "把结果缓存到 localStorage"
        },
        {
          "text": "用 setTimeout(0) 延后请求"
        },
        {
          "text": "用 AbortController，在 effect cleanup 中取消旧请求"
        }
      ],
      "answer": 3,
      "explain": "竞态需要让旧请求失效。effect cleanup 里 abort 旧请求，能从源头阻止旧响应落地。useMemo 不是异步副作用容器；setTimeout 不保证顺序；localStorage 只是存储，不能取消在途请求。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-2-01",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "useEffect 里的订阅何时清理？ · 变式 1",
      "prompt": "组件里订阅了 WebSocket，组件卸载后不想继续收到消息。正确做法是？",
      "options": [
        {
          "text": "把订阅写在 render 里"
        },
        {
          "text": "在 useEffect 返回 cleanup 函数取消订阅"
        },
        {
          "text": "用 setTimeout 延迟订阅"
        },
        {
          "text": "在组件外全局订阅一次永不清理"
        }
      ],
      "answer": 1,
      "explain": "useEffect 的返回函数会在依赖变化或卸载时执行，适合取消订阅、清定时器；写在 render 会重复订阅，全局永不清理会泄漏。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-2-02",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "useEffect 里的订阅何时清理？ · 变式 2",
      "prompt": "组件里订阅了 WebSocket，组件卸载后不想继续收到消息。正确做法是？",
      "options": [
        {
          "text": "把订阅写在 render 里"
        },
        {
          "text": "在 useEffect 返回 cleanup 函数取消订阅"
        },
        {
          "text": "用 setTimeout 延迟订阅"
        },
        {
          "text": "在组件外全局订阅一次永不清理"
        }
      ],
      "answer": 1,
      "explain": "useEffect 的返回函数会在依赖变化或卸载时执行，适合取消订阅、清定时器；写在 render 会重复订阅，全局永不清理会泄漏。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-2-03",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "useEffect 里的订阅何时清理？ · 变式 3",
      "prompt": "组件里订阅了 WebSocket，组件卸载后不想继续收到消息。正确做法是？",
      "options": [
        {
          "text": "在组件外全局订阅一次永不清理"
        },
        {
          "text": "把订阅写在 render 里"
        },
        {
          "text": "在 useEffect 返回 cleanup 函数取消订阅"
        },
        {
          "text": "用 setTimeout 延迟订阅"
        }
      ],
      "answer": 2,
      "explain": "useEffect 的返回函数会在依赖变化或卸载时执行，适合取消订阅、清定时器；写在 render 会重复订阅，全局永不清理会泄漏。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-2-04",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "useEffect 里的订阅何时清理？ · 变式 4",
      "prompt": "组件里订阅了 WebSocket，组件卸载后不想继续收到消息。正确做法是？",
      "options": [
        {
          "text": "在组件外全局订阅一次永不清理"
        },
        {
          "text": "用 setTimeout 延迟订阅"
        },
        {
          "text": "在 useEffect 返回 cleanup 函数取消订阅"
        },
        {
          "text": "把订阅写在 render 里"
        }
      ],
      "answer": 2,
      "explain": "useEffect 的返回函数会在依赖变化或卸载时执行，适合取消订阅、清定时器；写在 render 会重复订阅，全局永不清理会泄漏。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-2-05",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "useEffect 里的订阅何时清理？ · 变式 5",
      "prompt": "组件里订阅了 WebSocket，组件卸载后不想继续收到消息。正确做法是？",
      "options": [
        {
          "text": "在 useEffect 返回 cleanup 函数取消订阅"
        },
        {
          "text": "在组件外全局订阅一次永不清理"
        },
        {
          "text": "把订阅写在 render 里"
        },
        {
          "text": "用 setTimeout 延迟订阅"
        }
      ],
      "answer": 0,
      "explain": "useEffect 的返回函数会在依赖变化或卸载时执行，适合取消订阅、清定时器；写在 render 会重复订阅，全局永不清理会泄漏。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-2-06",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "useEffect 里的订阅何时清理？ · 变式 6",
      "prompt": "组件里订阅了 WebSocket，组件卸载后不想继续收到消息。正确做法是？",
      "options": [
        {
          "text": "在组件外全局订阅一次永不清理"
        },
        {
          "text": "用 setTimeout 延迟订阅"
        },
        {
          "text": "在 useEffect 返回 cleanup 函数取消订阅"
        },
        {
          "text": "把订阅写在 render 里"
        }
      ],
      "answer": 2,
      "explain": "useEffect 的返回函数会在依赖变化或卸载时执行，适合取消订阅、清定时器；写在 render 会重复订阅，全局永不清理会泄漏。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-2-07",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "useEffect 里的订阅何时清理？ · 变式 7",
      "prompt": "组件里订阅了 WebSocket，组件卸载后不想继续收到消息。正确做法是？",
      "options": [
        {
          "text": "把订阅写在 render 里"
        },
        {
          "text": "在组件外全局订阅一次永不清理"
        },
        {
          "text": "用 setTimeout 延迟订阅"
        },
        {
          "text": "在 useEffect 返回 cleanup 函数取消订阅"
        }
      ],
      "answer": 3,
      "explain": "useEffect 的返回函数会在依赖变化或卸载时执行，适合取消订阅、清定时器；写在 render 会重复订阅，全局永不清理会泄漏。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-2-08",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "useEffect 里的订阅何时清理？ · 变式 8",
      "prompt": "组件里订阅了 WebSocket，组件卸载后不想继续收到消息。正确做法是？",
      "options": [
        {
          "text": "用 setTimeout 延迟订阅"
        },
        {
          "text": "在组件外全局订阅一次永不清理"
        },
        {
          "text": "把订阅写在 render 里"
        },
        {
          "text": "在 useEffect 返回 cleanup 函数取消订阅"
        }
      ],
      "answer": 3,
      "explain": "useEffect 的返回函数会在依赖变化或卸载时执行，适合取消订阅、清定时器；写在 render 会重复订阅，全局永不清理会泄漏。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-2-09",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "useEffect 里的订阅何时清理？ · 变式 9",
      "prompt": "组件里订阅了 WebSocket，组件卸载后不想继续收到消息。正确做法是？",
      "options": [
        {
          "text": "在组件外全局订阅一次永不清理"
        },
        {
          "text": "在 useEffect 返回 cleanup 函数取消订阅"
        },
        {
          "text": "把订阅写在 render 里"
        },
        {
          "text": "用 setTimeout 延迟订阅"
        }
      ],
      "answer": 1,
      "explain": "useEffect 的返回函数会在依赖变化或卸载时执行，适合取消订阅、清定时器；写在 render 会重复订阅，全局永不清理会泄漏。"
    },
    {
      "id": "z146-fs-frontend-choice-frontend-choice-2-10",
      "subject": "frontend",
      "type": "choice",
      "points": 0.1,
      "title": "useEffect 里的订阅何时清理？ · 变式 10",
      "prompt": "组件里订阅了 WebSocket，组件卸载后不想继续收到消息。正确做法是？",
      "options": [
        {
          "text": "在 useEffect 返回 cleanup 函数取消订阅"
        },
        {
          "text": "用 setTimeout 延迟订阅"
        },
        {
          "text": "在组件外全局订阅一次永不清理"
        },
        {
          "text": "把订阅写在 render 里"
        }
      ],
      "answer": 0,
      "explain": "useEffect 的返回函数会在依赖变化或卸载时执行，适合取消订阅、清定时器；写在 render 会重复订阅，全局永不清理会泄漏。"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-01",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "Vite 端口被谁占了 · 变式 1",
      "prompt": "启动 Vite 时报 5173 端口已被占用。想找到占用端口的进程，选哪条？",
      "options": [
        {
          "text": "构建生产包",
          "code": "npm run build"
        },
        {
          "text": "重新安装依赖",
          "code": "npm install"
        },
        {
          "text": "查看 5173 端口占用进程",
          "code": "lsof -i :5173"
        },
        {
          "text": "用浏览器打开页面",
          "code": "open http://localhost:5173"
        }
      ],
      "answer": 2,
      "explain": "lsof -i :5173 能定位监听该端口的 PID；npm install/build 不解决端口冲突，open 只是打开浏览器，不会告诉你谁占着端口。",
      "code": "Error: listen EADDRINUSE: address already in use :::5173"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-02",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "Vite 端口被谁占了 · 变式 2",
      "prompt": "启动 Vite 时报 5173 端口已被占用。想找到占用端口的进程，选哪条？",
      "options": [
        {
          "text": "查看 5173 端口占用进程",
          "code": "lsof -i :5173"
        },
        {
          "text": "用浏览器打开页面",
          "code": "open http://localhost:5173"
        },
        {
          "text": "构建生产包",
          "code": "npm run build"
        },
        {
          "text": "重新安装依赖",
          "code": "npm install"
        }
      ],
      "answer": 0,
      "explain": "lsof -i :5173 能定位监听该端口的 PID；npm install/build 不解决端口冲突，open 只是打开浏览器，不会告诉你谁占着端口。",
      "code": "Error: listen EADDRINUSE: address already in use :::5173"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-03",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "Vite 端口被谁占了 · 变式 3",
      "prompt": "启动 Vite 时报 5173 端口已被占用。想找到占用端口的进程，选哪条？",
      "options": [
        {
          "text": "构建生产包",
          "code": "npm run build"
        },
        {
          "text": "查看 5173 端口占用进程",
          "code": "lsof -i :5173"
        },
        {
          "text": "用浏览器打开页面",
          "code": "open http://localhost:5173"
        },
        {
          "text": "重新安装依赖",
          "code": "npm install"
        }
      ],
      "answer": 1,
      "explain": "lsof -i :5173 能定位监听该端口的 PID；npm install/build 不解决端口冲突，open 只是打开浏览器，不会告诉你谁占着端口。",
      "code": "Error: listen EADDRINUSE: address already in use :::5173"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-04",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "Vite 端口被谁占了 · 变式 4",
      "prompt": "启动 Vite 时报 5173 端口已被占用。想找到占用端口的进程，选哪条？",
      "options": [
        {
          "text": "构建生产包",
          "code": "npm run build"
        },
        {
          "text": "用浏览器打开页面",
          "code": "open http://localhost:5173"
        },
        {
          "text": "查看 5173 端口占用进程",
          "code": "lsof -i :5173"
        },
        {
          "text": "重新安装依赖",
          "code": "npm install"
        }
      ],
      "answer": 2,
      "explain": "lsof -i :5173 能定位监听该端口的 PID；npm install/build 不解决端口冲突，open 只是打开浏览器，不会告诉你谁占着端口。",
      "code": "Error: listen EADDRINUSE: address already in use :::5173"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-05",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "Vite 端口被谁占了 · 变式 5",
      "prompt": "启动 Vite 时报 5173 端口已被占用。想找到占用端口的进程，选哪条？",
      "options": [
        {
          "text": "构建生产包",
          "code": "npm run build"
        },
        {
          "text": "查看 5173 端口占用进程",
          "code": "lsof -i :5173"
        },
        {
          "text": "用浏览器打开页面",
          "code": "open http://localhost:5173"
        },
        {
          "text": "重新安装依赖",
          "code": "npm install"
        }
      ],
      "answer": 1,
      "explain": "lsof -i :5173 能定位监听该端口的 PID；npm install/build 不解决端口冲突，open 只是打开浏览器，不会告诉你谁占着端口。",
      "code": "Error: listen EADDRINUSE: address already in use :::5173"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-06",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "Vite 端口被谁占了 · 变式 6",
      "prompt": "启动 Vite 时报 5173 端口已被占用。想找到占用端口的进程，选哪条？",
      "options": [
        {
          "text": "查看 5173 端口占用进程",
          "code": "lsof -i :5173"
        },
        {
          "text": "重新安装依赖",
          "code": "npm install"
        },
        {
          "text": "用浏览器打开页面",
          "code": "open http://localhost:5173"
        },
        {
          "text": "构建生产包",
          "code": "npm run build"
        }
      ],
      "answer": 0,
      "explain": "lsof -i :5173 能定位监听该端口的 PID；npm install/build 不解决端口冲突，open 只是打开浏览器，不会告诉你谁占着端口。",
      "code": "Error: listen EADDRINUSE: address already in use :::5173"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-07",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "Vite 端口被谁占了 · 变式 7",
      "prompt": "启动 Vite 时报 5173 端口已被占用。想找到占用端口的进程，选哪条？",
      "options": [
        {
          "text": "构建生产包",
          "code": "npm run build"
        },
        {
          "text": "用浏览器打开页面",
          "code": "open http://localhost:5173"
        },
        {
          "text": "重新安装依赖",
          "code": "npm install"
        },
        {
          "text": "查看 5173 端口占用进程",
          "code": "lsof -i :5173"
        }
      ],
      "answer": 3,
      "explain": "lsof -i :5173 能定位监听该端口的 PID；npm install/build 不解决端口冲突，open 只是打开浏览器，不会告诉你谁占着端口。",
      "code": "Error: listen EADDRINUSE: address already in use :::5173"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-08",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "Vite 端口被谁占了 · 变式 8",
      "prompt": "启动 Vite 时报 5173 端口已被占用。想找到占用端口的进程，选哪条？",
      "options": [
        {
          "text": "用浏览器打开页面",
          "code": "open http://localhost:5173"
        },
        {
          "text": "查看 5173 端口占用进程",
          "code": "lsof -i :5173"
        },
        {
          "text": "重新安装依赖",
          "code": "npm install"
        },
        {
          "text": "构建生产包",
          "code": "npm run build"
        }
      ],
      "answer": 1,
      "explain": "lsof -i :5173 能定位监听该端口的 PID；npm install/build 不解决端口冲突，open 只是打开浏览器，不会告诉你谁占着端口。",
      "code": "Error: listen EADDRINUSE: address already in use :::5173"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-09",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "Vite 端口被谁占了 · 变式 9",
      "prompt": "启动 Vite 时报 5173 端口已被占用。想找到占用端口的进程，选哪条？",
      "options": [
        {
          "text": "构建生产包",
          "code": "npm run build"
        },
        {
          "text": "用浏览器打开页面",
          "code": "open http://localhost:5173"
        },
        {
          "text": "重新安装依赖",
          "code": "npm install"
        },
        {
          "text": "查看 5173 端口占用进程",
          "code": "lsof -i :5173"
        }
      ],
      "answer": 3,
      "explain": "lsof -i :5173 能定位监听该端口的 PID；npm install/build 不解决端口冲突，open 只是打开浏览器，不会告诉你谁占着端口。",
      "code": "Error: listen EADDRINUSE: address already in use :::5173"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-10",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "Vite 端口被谁占了 · 变式 10",
      "prompt": "启动 Vite 时报 5173 端口已被占用。想找到占用端口的进程，选哪条？",
      "options": [
        {
          "text": "查看 5173 端口占用进程",
          "code": "lsof -i :5173"
        },
        {
          "text": "用浏览器打开页面",
          "code": "open http://localhost:5173"
        },
        {
          "text": "重新安装依赖",
          "code": "npm install"
        },
        {
          "text": "构建生产包",
          "code": "npm run build"
        }
      ],
      "answer": 0,
      "explain": "lsof -i :5173 能定位监听该端口的 PID；npm install/build 不解决端口冲突，open 只是打开浏览器，不会告诉你谁占着端口。",
      "code": "Error: listen EADDRINUSE: address already in use :::5173"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-2-01",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "让 Vite 监听局域网 · 变式 1",
      "prompt": "想让手机在同一局域网访问 Vite 开发服务器，选哪条启动命令？",
      "options": [
        {
          "text": "指定 host 启动",
          "code": "npx vite --host 0.0.0.0"
        },
        {
          "text": "只预览构建结果",
          "code": "npx vite preview"
        },
        {
          "text": "只构建生产包",
          "code": "npx vite build"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        }
      ],
      "answer": 0,
      "explain": "Vite 默认只监听 localhost；--host 0.0.0.0 绑定所有网卡，手机才能通过电脑局域网 IP 访问。"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-2-02",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "让 Vite 监听局域网 · 变式 2",
      "prompt": "想让手机在同一局域网访问 Vite 开发服务器，选哪条启动命令？",
      "options": [
        {
          "text": "指定 host 启动",
          "code": "npx vite --host 0.0.0.0"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "只预览构建结果",
          "code": "npx vite preview"
        },
        {
          "text": "只构建生产包",
          "code": "npx vite build"
        }
      ],
      "answer": 0,
      "explain": "Vite 默认只监听 localhost；--host 0.0.0.0 绑定所有网卡，手机才能通过电脑局域网 IP 访问。"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-2-03",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "让 Vite 监听局域网 · 变式 3",
      "prompt": "想让手机在同一局域网访问 Vite 开发服务器，选哪条启动命令？",
      "options": [
        {
          "text": "只构建生产包",
          "code": "npx vite build"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "指定 host 启动",
          "code": "npx vite --host 0.0.0.0"
        },
        {
          "text": "只预览构建结果",
          "code": "npx vite preview"
        }
      ],
      "answer": 2,
      "explain": "Vite 默认只监听 localhost；--host 0.0.0.0 绑定所有网卡，手机才能通过电脑局域网 IP 访问。"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-2-04",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "让 Vite 监听局域网 · 变式 4",
      "prompt": "想让手机在同一局域网访问 Vite 开发服务器，选哪条启动命令？",
      "options": [
        {
          "text": "只构建生产包",
          "code": "npx vite build"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "指定 host 启动",
          "code": "npx vite --host 0.0.0.0"
        },
        {
          "text": "只预览构建结果",
          "code": "npx vite preview"
        }
      ],
      "answer": 2,
      "explain": "Vite 默认只监听 localhost；--host 0.0.0.0 绑定所有网卡，手机才能通过电脑局域网 IP 访问。"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-2-05",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "让 Vite 监听局域网 · 变式 5",
      "prompt": "想让手机在同一局域网访问 Vite 开发服务器，选哪条启动命令？",
      "options": [
        {
          "text": "指定 host 启动",
          "code": "npx vite --host 0.0.0.0"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "只预览构建结果",
          "code": "npx vite preview"
        },
        {
          "text": "只构建生产包",
          "code": "npx vite build"
        }
      ],
      "answer": 0,
      "explain": "Vite 默认只监听 localhost；--host 0.0.0.0 绑定所有网卡，手机才能通过电脑局域网 IP 访问。"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-2-06",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "让 Vite 监听局域网 · 变式 6",
      "prompt": "想让手机在同一局域网访问 Vite 开发服务器，选哪条启动命令？",
      "options": [
        {
          "text": "只预览构建结果",
          "code": "npx vite preview"
        },
        {
          "text": "指定 host 启动",
          "code": "npx vite --host 0.0.0.0"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "只构建生产包",
          "code": "npx vite build"
        }
      ],
      "answer": 1,
      "explain": "Vite 默认只监听 localhost；--host 0.0.0.0 绑定所有网卡，手机才能通过电脑局域网 IP 访问。"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-2-07",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "让 Vite 监听局域网 · 变式 7",
      "prompt": "想让手机在同一局域网访问 Vite 开发服务器，选哪条启动命令？",
      "options": [
        {
          "text": "指定 host 启动",
          "code": "npx vite --host 0.0.0.0"
        },
        {
          "text": "只构建生产包",
          "code": "npx vite build"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "只预览构建结果",
          "code": "npx vite preview"
        }
      ],
      "answer": 0,
      "explain": "Vite 默认只监听 localhost；--host 0.0.0.0 绑定所有网卡，手机才能通过电脑局域网 IP 访问。"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-2-08",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "让 Vite 监听局域网 · 变式 8",
      "prompt": "想让手机在同一局域网访问 Vite 开发服务器，选哪条启动命令？",
      "options": [
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "只构建生产包",
          "code": "npx vite build"
        },
        {
          "text": "指定 host 启动",
          "code": "npx vite --host 0.0.0.0"
        },
        {
          "text": "只预览构建结果",
          "code": "npx vite preview"
        }
      ],
      "answer": 2,
      "explain": "Vite 默认只监听 localhost；--host 0.0.0.0 绑定所有网卡，手机才能通过电脑局域网 IP 访问。"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-2-09",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "让 Vite 监听局域网 · 变式 9",
      "prompt": "想让手机在同一局域网访问 Vite 开发服务器，选哪条启动命令？",
      "options": [
        {
          "text": "只构建生产包",
          "code": "npx vite build"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "指定 host 启动",
          "code": "npx vite --host 0.0.0.0"
        },
        {
          "text": "只预览构建结果",
          "code": "npx vite preview"
        }
      ],
      "answer": 2,
      "explain": "Vite 默认只监听 localhost；--host 0.0.0.0 绑定所有网卡，手机才能通过电脑局域网 IP 访问。"
    },
    {
      "id": "z146-fs-frontend-command-frontend-command-2-10",
      "subject": "frontend",
      "type": "command",
      "points": 0.1,
      "title": "让 Vite 监听局域网 · 变式 10",
      "prompt": "想让手机在同一局域网访问 Vite 开发服务器，选哪条启动命令？",
      "options": [
        {
          "text": "只预览构建结果",
          "code": "npx vite preview"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "指定 host 启动",
          "code": "npx vite --host 0.0.0.0"
        },
        {
          "text": "只构建生产包",
          "code": "npx vite build"
        }
      ],
      "answer": 2,
      "explain": "Vite 默认只监听 localhost；--host 0.0.0.0 绑定所有网卡，手机才能通过电脑局域网 IP 访问。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-01",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 1",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        }
      ],
      "answer": 1,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-02",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 2",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        }
      ],
      "answer": 1,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-03",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 3",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 setCount 移到组件外"
        }
      ],
      "answer": 1,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-04",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 4",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        }
      ],
      "answer": 3,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-05",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 5",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        }
      ],
      "answer": 2,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-06",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 6",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 setCount 移到组件外"
        }
      ],
      "answer": 2,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-07",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 7",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setCount 移到组件外"
        }
      ],
      "answer": 0,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-08",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 8",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        }
      ],
      "answer": 3,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-09",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 9",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        }
      ],
      "answer": 3,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-10",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 10",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        }
      ],
      "answer": 3,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-11",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 11",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        }
      ],
      "answer": 2,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-12",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 12",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        }
      ],
      "answer": 1,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-13",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 13",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        }
      ],
      "answer": 0,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-14",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 14",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        }
      ],
      "answer": 2,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-15",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 15",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setCount 移到组件外"
        }
      ],
      "answer": 1,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-16",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 16",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        }
      ],
      "answer": 3,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-17",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 17",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        }
      ],
      "answer": 2,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-18",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 18",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        }
      ],
      "answer": 3,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-19",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 19",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        }
      ],
      "answer": 1,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-20",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 20",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        }
      ],
      "answer": 0,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-21",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 21",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 setCount 移到组件外"
        }
      ],
      "answer": 2,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-22",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 22",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        }
      ],
      "answer": 3,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-23",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 23",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        }
      ],
      "answer": 3,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-24",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 24",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setCount 移到组件外"
        }
      ],
      "answer": 0,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-25",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 25",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        }
      ],
      "answer": 3,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-26",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 26",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        }
      ],
      "answer": 3,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-27",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 27",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        }
      ],
      "answer": 1,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-28",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 28",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        }
      ],
      "answer": 1,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-29",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 29",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        }
      ],
      "answer": 3,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-30",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "计数器为什么停在 1？ · 变式 30",
      "prompt": "计数器每秒只加 1 次，之后停在 1。看代码，选正确补丁。",
      "code": "useEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 setCount 移到组件外"
        },
        {
          "text": "把 setInterval 换成 setTimeout",
          "code": "setTimeout(() => setCount(count + 1), 1000)"
        },
        {
          "text": "用函数式更新读取最新状态",
          "code": "setCount(c => c + 1)"
        },
        {
          "text": "把 count 加入依赖数组",
          "code": "}, [count]);"
        }
      ],
      "answer": 2,
      "explain": "空依赖数组的 effect 只捕获首次渲染时的 count=0，之后定时器一直执行 setCount(0+1)。函数式更新 setCount(c => c + 1) 总能拿到最新值；把 count 加入依赖会每秒重建定时器；setTimeout 只执行一次；setter 不能随便移到组件外。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-01",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 1",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        }
      ],
      "answer": 1,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-02",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 2",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        }
      ],
      "answer": 3,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-03",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 3",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        }
      ],
      "answer": 3,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-04",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 4",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        }
      ],
      "answer": 3,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-05",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 5",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        }
      ],
      "answer": 3,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-06",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 6",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        }
      ],
      "answer": 1,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-07",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 7",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 useState 改成 useRef"
        }
      ],
      "answer": 2,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-08",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 8",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        }
      ],
      "answer": 2,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-09",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 9",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 useState 改成 useRef"
        }
      ],
      "answer": 2,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-10",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 10",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        }
      ],
      "answer": 2,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-11",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 11",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 useState 改成 useRef"
        }
      ],
      "answer": 2,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-12",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 12",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        }
      ],
      "answer": 2,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-13",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 13",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 useState 改成 useRef"
        }
      ],
      "answer": 2,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-14",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 14",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        }
      ],
      "answer": 0,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-15",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 15",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "把 useState 改成 useRef"
        }
      ],
      "answer": 1,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-16",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 16",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 useState 改成 useRef"
        }
      ],
      "answer": 2,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-17",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 17",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        }
      ],
      "answer": 0,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-18",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 18",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        }
      ],
      "answer": 3,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-19",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 19",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        }
      ],
      "answer": 1,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-20",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 20",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        }
      ],
      "answer": 1,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-21",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 21",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        }
      ],
      "answer": 3,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-22",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 22",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "把 useState 改成 useRef"
        }
      ],
      "answer": 1,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-23",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 23",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        }
      ],
      "answer": 0,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-24",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 24",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        }
      ],
      "answer": 1,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-25",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 25",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "把 useState 改成 useRef"
        }
      ],
      "answer": 1,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-26",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 26",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        }
      ],
      "answer": 1,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-27",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 27",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        }
      ],
      "answer": 1,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-28",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 28",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        }
      ],
      "answer": 2,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-29",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 29",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "把 useState 改成 useRef"
        },
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        }
      ],
      "answer": 3,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-frontend-debug-frontend-debug-2-30",
      "subject": "frontend",
      "type": "debug",
      "points": 0.1,
      "title": "定时器里的计数为什么一直是 1？ · 变式 30",
      "prompt": "点击后计数只加到 1，interval 每次读到的都是旧 count。选正确补丁。",
      "code": "const [count, setCount] = useState(0);\nuseEffect(() => {\n  const id = setInterval(() => setCount(count + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
      "options": [
        {
          "text": "删掉 clearInterval",
          "code": "// return () => clearInterval(id)"
        },
        {
          "text": "用函数式更新避免读旧闭包",
          "code": "setCount(c => c + 1);"
        },
        {
          "text": "把 interval 改成 0 毫秒",
          "code": "setInterval(..., 0)"
        },
        {
          "text": "把 useState 改成 useRef"
        }
      ],
      "answer": 1,
      "explain": "effect 依赖为空时闭包捕获的是初始 count=0，每次都 setCount(1)。函数式更新 c=>c+1 总能拿到最新值；缩短间隔、不清定时器都更糟。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-01",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "JWT 过期应该返回什么？ · 变式 1",
      "prompt": "客户端携带的 JWT 已过期，API 最合适的响应状态码是？",
      "options": [
        {
          "text": "403 Forbidden"
        },
        {
          "text": "200，并在 body 里写 ok:false"
        },
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "500 Internal Server Error"
        }
      ],
      "answer": 2,
      "explain": "401 表示请求没有有效身份凭证，过期 token 正属于这一类。403 是身份有效但没权限；200 会让客户端误以为成功；500 是服务端错误，不是认证失败。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-02",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "JWT 过期应该返回什么？ · 变式 2",
      "prompt": "客户端携带的 JWT 已过期，API 最合适的响应状态码是？",
      "options": [
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "403 Forbidden"
        },
        {
          "text": "500 Internal Server Error"
        },
        {
          "text": "200，并在 body 里写 ok:false"
        }
      ],
      "answer": 0,
      "explain": "401 表示请求没有有效身份凭证，过期 token 正属于这一类。403 是身份有效但没权限；200 会让客户端误以为成功；500 是服务端错误，不是认证失败。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-03",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "JWT 过期应该返回什么？ · 变式 3",
      "prompt": "客户端携带的 JWT 已过期，API 最合适的响应状态码是？",
      "options": [
        {
          "text": "200，并在 body 里写 ok:false"
        },
        {
          "text": "403 Forbidden"
        },
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "500 Internal Server Error"
        }
      ],
      "answer": 2,
      "explain": "401 表示请求没有有效身份凭证，过期 token 正属于这一类。403 是身份有效但没权限；200 会让客户端误以为成功；500 是服务端错误，不是认证失败。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-04",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "JWT 过期应该返回什么？ · 变式 4",
      "prompt": "客户端携带的 JWT 已过期，API 最合适的响应状态码是？",
      "options": [
        {
          "text": "403 Forbidden"
        },
        {
          "text": "200，并在 body 里写 ok:false"
        },
        {
          "text": "500 Internal Server Error"
        },
        {
          "text": "401 Unauthorized"
        }
      ],
      "answer": 3,
      "explain": "401 表示请求没有有效身份凭证，过期 token 正属于这一类。403 是身份有效但没权限；200 会让客户端误以为成功；500 是服务端错误，不是认证失败。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-05",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "JWT 过期应该返回什么？ · 变式 5",
      "prompt": "客户端携带的 JWT 已过期，API 最合适的响应状态码是？",
      "options": [
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "200，并在 body 里写 ok:false"
        },
        {
          "text": "403 Forbidden"
        },
        {
          "text": "500 Internal Server Error"
        }
      ],
      "answer": 0,
      "explain": "401 表示请求没有有效身份凭证，过期 token 正属于这一类。403 是身份有效但没权限；200 会让客户端误以为成功；500 是服务端错误，不是认证失败。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-06",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "JWT 过期应该返回什么？ · 变式 6",
      "prompt": "客户端携带的 JWT 已过期，API 最合适的响应状态码是？",
      "options": [
        {
          "text": "403 Forbidden"
        },
        {
          "text": "500 Internal Server Error"
        },
        {
          "text": "200，并在 body 里写 ok:false"
        },
        {
          "text": "401 Unauthorized"
        }
      ],
      "answer": 3,
      "explain": "401 表示请求没有有效身份凭证，过期 token 正属于这一类。403 是身份有效但没权限；200 会让客户端误以为成功；500 是服务端错误，不是认证失败。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-07",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "JWT 过期应该返回什么？ · 变式 7",
      "prompt": "客户端携带的 JWT 已过期，API 最合适的响应状态码是？",
      "options": [
        {
          "text": "200，并在 body 里写 ok:false"
        },
        {
          "text": "500 Internal Server Error"
        },
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "403 Forbidden"
        }
      ],
      "answer": 2,
      "explain": "401 表示请求没有有效身份凭证，过期 token 正属于这一类。403 是身份有效但没权限；200 会让客户端误以为成功；500 是服务端错误，不是认证失败。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-08",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "JWT 过期应该返回什么？ · 变式 8",
      "prompt": "客户端携带的 JWT 已过期，API 最合适的响应状态码是？",
      "options": [
        {
          "text": "500 Internal Server Error"
        },
        {
          "text": "200，并在 body 里写 ok:false"
        },
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "403 Forbidden"
        }
      ],
      "answer": 2,
      "explain": "401 表示请求没有有效身份凭证，过期 token 正属于这一类。403 是身份有效但没权限；200 会让客户端误以为成功；500 是服务端错误，不是认证失败。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-09",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "JWT 过期应该返回什么？ · 变式 9",
      "prompt": "客户端携带的 JWT 已过期，API 最合适的响应状态码是？",
      "options": [
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "200，并在 body 里写 ok:false"
        },
        {
          "text": "403 Forbidden"
        },
        {
          "text": "500 Internal Server Error"
        }
      ],
      "answer": 0,
      "explain": "401 表示请求没有有效身份凭证，过期 token 正属于这一类。403 是身份有效但没权限；200 会让客户端误以为成功；500 是服务端错误，不是认证失败。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-10",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "JWT 过期应该返回什么？ · 变式 10",
      "prompt": "客户端携带的 JWT 已过期，API 最合适的响应状态码是？",
      "options": [
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "200，并在 body 里写 ok:false"
        },
        {
          "text": "500 Internal Server Error"
        },
        {
          "text": "403 Forbidden"
        }
      ],
      "answer": 0,
      "explain": "401 表示请求没有有效身份凭证，过期 token 正属于这一类。403 是身份有效但没权限；200 会让客户端误以为成功；500 是服务端错误，不是认证失败。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-2-01",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "401 和 403 怎么区分？ · 变式 1",
      "prompt": "用户已登录，但访问管理员接口被拒绝。最合适的响应码是？",
      "options": [
        {
          "text": "403 Forbidden"
        },
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "302 重定向到首页"
        },
        {
          "text": "500 Internal Server Error"
        }
      ],
      "answer": 0,
      "explain": "401 表示没有认证或凭证无效；403 表示已认证但权限不足。已登录用户访问管理员接口应返回 403。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-2-02",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "401 和 403 怎么区分？ · 变式 2",
      "prompt": "用户已登录，但访问管理员接口被拒绝。最合适的响应码是？",
      "options": [
        {
          "text": "302 重定向到首页"
        },
        {
          "text": "500 Internal Server Error"
        },
        {
          "text": "403 Forbidden"
        },
        {
          "text": "401 Unauthorized"
        }
      ],
      "answer": 2,
      "explain": "401 表示没有认证或凭证无效；403 表示已认证但权限不足。已登录用户访问管理员接口应返回 403。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-2-03",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "401 和 403 怎么区分？ · 变式 3",
      "prompt": "用户已登录，但访问管理员接口被拒绝。最合适的响应码是？",
      "options": [
        {
          "text": "302 重定向到首页"
        },
        {
          "text": "403 Forbidden"
        },
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "500 Internal Server Error"
        }
      ],
      "answer": 1,
      "explain": "401 表示没有认证或凭证无效；403 表示已认证但权限不足。已登录用户访问管理员接口应返回 403。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-2-04",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "401 和 403 怎么区分？ · 变式 4",
      "prompt": "用户已登录，但访问管理员接口被拒绝。最合适的响应码是？",
      "options": [
        {
          "text": "500 Internal Server Error"
        },
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "403 Forbidden"
        },
        {
          "text": "302 重定向到首页"
        }
      ],
      "answer": 2,
      "explain": "401 表示没有认证或凭证无效；403 表示已认证但权限不足。已登录用户访问管理员接口应返回 403。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-2-05",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "401 和 403 怎么区分？ · 变式 5",
      "prompt": "用户已登录，但访问管理员接口被拒绝。最合适的响应码是？",
      "options": [
        {
          "text": "500 Internal Server Error"
        },
        {
          "text": "403 Forbidden"
        },
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "302 重定向到首页"
        }
      ],
      "answer": 1,
      "explain": "401 表示没有认证或凭证无效；403 表示已认证但权限不足。已登录用户访问管理员接口应返回 403。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-2-06",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "401 和 403 怎么区分？ · 变式 6",
      "prompt": "用户已登录，但访问管理员接口被拒绝。最合适的响应码是？",
      "options": [
        {
          "text": "500 Internal Server Error"
        },
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "302 重定向到首页"
        },
        {
          "text": "403 Forbidden"
        }
      ],
      "answer": 3,
      "explain": "401 表示没有认证或凭证无效；403 表示已认证但权限不足。已登录用户访问管理员接口应返回 403。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-2-07",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "401 和 403 怎么区分？ · 变式 7",
      "prompt": "用户已登录，但访问管理员接口被拒绝。最合适的响应码是？",
      "options": [
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "302 重定向到首页"
        },
        {
          "text": "403 Forbidden"
        },
        {
          "text": "500 Internal Server Error"
        }
      ],
      "answer": 2,
      "explain": "401 表示没有认证或凭证无效；403 表示已认证但权限不足。已登录用户访问管理员接口应返回 403。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-2-08",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "401 和 403 怎么区分？ · 变式 8",
      "prompt": "用户已登录，但访问管理员接口被拒绝。最合适的响应码是？",
      "options": [
        {
          "text": "500 Internal Server Error"
        },
        {
          "text": "403 Forbidden"
        },
        {
          "text": "302 重定向到首页"
        },
        {
          "text": "401 Unauthorized"
        }
      ],
      "answer": 1,
      "explain": "401 表示没有认证或凭证无效；403 表示已认证但权限不足。已登录用户访问管理员接口应返回 403。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-2-09",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "401 和 403 怎么区分？ · 变式 9",
      "prompt": "用户已登录，但访问管理员接口被拒绝。最合适的响应码是？",
      "options": [
        {
          "text": "403 Forbidden"
        },
        {
          "text": "500 Internal Server Error"
        },
        {
          "text": "302 重定向到首页"
        },
        {
          "text": "401 Unauthorized"
        }
      ],
      "answer": 0,
      "explain": "401 表示没有认证或凭证无效；403 表示已认证但权限不足。已登录用户访问管理员接口应返回 403。"
    },
    {
      "id": "z146-fs-api-auth-choice-auth-choice-2-10",
      "subject": "api-auth",
      "type": "choice",
      "points": 0.1,
      "title": "401 和 403 怎么区分？ · 变式 10",
      "prompt": "用户已登录，但访问管理员接口被拒绝。最合适的响应码是？",
      "options": [
        {
          "text": "401 Unauthorized"
        },
        {
          "text": "500 Internal Server Error"
        },
        {
          "text": "403 Forbidden"
        },
        {
          "text": "302 重定向到首页"
        }
      ],
      "answer": 2,
      "explain": "401 表示没有认证或凭证无效；403 表示已认证但权限不足。已登录用户访问管理员接口应返回 403。"
    },
    {
      "id": "z146-fs-api-auth-command-api-auth-command-01",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 1",
      "prompt": "本地接口要求 Authorization: Bearer <token>。你想用 curl 发 GET 请求验证 /api/me，选哪条？",
      "options": [
        {
          "text": "用 POST 发空请求",
          "code": "curl -X POST http://localhost:8080/api/me"
        },
        {
          "text": "带 Bearer 头请求",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "把 token 当请求体",
          "code": "curl -d \"$TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "只放 token 不放 Bearer",
          "code": "curl -H \"Authorization: $TOKEN\" https://localhost:8080/api/me"
        }
      ],
      "answer": 1,
      "explain": "受保护接口需要 GET + Authorization 头，格式是 Bearer 加空格加 token，并且本地服务用 http；POST、缺少 Bearer、把 token 放 body 都不符合接口约定。",
      "code": "$ curl -i http://localhost:8080/api/me\nHTTP/1.1 401 Unauthorized"
    },
    {
      "id": "z146-fs-api-auth-command-api-auth-command-02",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 2",
      "prompt": "本地接口要求 Authorization: Bearer <token>。你想用 curl 发 GET 请求验证 /api/me，选哪条？",
      "options": [
        {
          "text": "把 token 当请求体",
          "code": "curl -d \"$TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "只放 token 不放 Bearer",
          "code": "curl -H \"Authorization: $TOKEN\" https://localhost:8080/api/me"
        },
        {
          "text": "用 POST 发空请求",
          "code": "curl -X POST http://localhost:8080/api/me"
        },
        {
          "text": "带 Bearer 头请求",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:8080/api/me"
        }
      ],
      "answer": 3,
      "explain": "受保护接口需要 GET + Authorization 头，格式是 Bearer 加空格加 token，并且本地服务用 http；POST、缺少 Bearer、把 token 放 body 都不符合接口约定。",
      "code": "$ curl -i http://localhost:8080/api/me\nHTTP/1.1 401 Unauthorized"
    },
    {
      "id": "z146-fs-api-auth-command-api-auth-command-03",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 3",
      "prompt": "本地接口要求 Authorization: Bearer <token>。你想用 curl 发 GET 请求验证 /api/me，选哪条？",
      "options": [
        {
          "text": "用 POST 发空请求",
          "code": "curl -X POST http://localhost:8080/api/me"
        },
        {
          "text": "把 token 当请求体",
          "code": "curl -d \"$TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "只放 token 不放 Bearer",
          "code": "curl -H \"Authorization: $TOKEN\" https://localhost:8080/api/me"
        },
        {
          "text": "带 Bearer 头请求",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:8080/api/me"
        }
      ],
      "answer": 3,
      "explain": "受保护接口需要 GET + Authorization 头，格式是 Bearer 加空格加 token，并且本地服务用 http；POST、缺少 Bearer、把 token 放 body 都不符合接口约定。",
      "code": "$ curl -i http://localhost:8080/api/me\nHTTP/1.1 401 Unauthorized"
    },
    {
      "id": "z146-fs-api-auth-command-api-auth-command-04",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 4",
      "prompt": "本地接口要求 Authorization: Bearer <token>。你想用 curl 发 GET 请求验证 /api/me，选哪条？",
      "options": [
        {
          "text": "用 POST 发空请求",
          "code": "curl -X POST http://localhost:8080/api/me"
        },
        {
          "text": "只放 token 不放 Bearer",
          "code": "curl -H \"Authorization: $TOKEN\" https://localhost:8080/api/me"
        },
        {
          "text": "把 token 当请求体",
          "code": "curl -d \"$TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "带 Bearer 头请求",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:8080/api/me"
        }
      ],
      "answer": 3,
      "explain": "受保护接口需要 GET + Authorization 头，格式是 Bearer 加空格加 token，并且本地服务用 http；POST、缺少 Bearer、把 token 放 body 都不符合接口约定。",
      "code": "$ curl -i http://localhost:8080/api/me\nHTTP/1.1 401 Unauthorized"
    },
    {
      "id": "z146-fs-api-auth-command-api-auth-command-05",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 5",
      "prompt": "本地接口要求 Authorization: Bearer <token>。你想用 curl 发 GET 请求验证 /api/me，选哪条？",
      "options": [
        {
          "text": "用 POST 发空请求",
          "code": "curl -X POST http://localhost:8080/api/me"
        },
        {
          "text": "把 token 当请求体",
          "code": "curl -d \"$TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "只放 token 不放 Bearer",
          "code": "curl -H \"Authorization: $TOKEN\" https://localhost:8080/api/me"
        },
        {
          "text": "带 Bearer 头请求",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:8080/api/me"
        }
      ],
      "answer": 3,
      "explain": "受保护接口需要 GET + Authorization 头，格式是 Bearer 加空格加 token，并且本地服务用 http；POST、缺少 Bearer、把 token 放 body 都不符合接口约定。",
      "code": "$ curl -i http://localhost:8080/api/me\nHTTP/1.1 401 Unauthorized"
    },
    {
      "id": "z146-fs-api-auth-command-api-auth-command-06",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 6",
      "prompt": "本地接口要求 Authorization: Bearer <token>。你想用 curl 发 GET 请求验证 /api/me，选哪条？",
      "options": [
        {
          "text": "把 token 当请求体",
          "code": "curl -d \"$TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "带 Bearer 头请求",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "只放 token 不放 Bearer",
          "code": "curl -H \"Authorization: $TOKEN\" https://localhost:8080/api/me"
        },
        {
          "text": "用 POST 发空请求",
          "code": "curl -X POST http://localhost:8080/api/me"
        }
      ],
      "answer": 1,
      "explain": "受保护接口需要 GET + Authorization 头，格式是 Bearer 加空格加 token，并且本地服务用 http；POST、缺少 Bearer、把 token 放 body 都不符合接口约定。",
      "code": "$ curl -i http://localhost:8080/api/me\nHTTP/1.1 401 Unauthorized"
    },
    {
      "id": "z146-fs-api-auth-command-api-auth-command-07",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 7",
      "prompt": "本地接口要求 Authorization: Bearer <token>。你想用 curl 发 GET 请求验证 /api/me，选哪条？",
      "options": [
        {
          "text": "用 POST 发空请求",
          "code": "curl -X POST http://localhost:8080/api/me"
        },
        {
          "text": "只放 token 不放 Bearer",
          "code": "curl -H \"Authorization: $TOKEN\" https://localhost:8080/api/me"
        },
        {
          "text": "带 Bearer 头请求",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "把 token 当请求体",
          "code": "curl -d \"$TOKEN\" http://localhost:8080/api/me"
        }
      ],
      "answer": 2,
      "explain": "受保护接口需要 GET + Authorization 头，格式是 Bearer 加空格加 token，并且本地服务用 http；POST、缺少 Bearer、把 token 放 body 都不符合接口约定。",
      "code": "$ curl -i http://localhost:8080/api/me\nHTTP/1.1 401 Unauthorized"
    },
    {
      "id": "z146-fs-api-auth-command-api-auth-command-08",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 8",
      "prompt": "本地接口要求 Authorization: Bearer <token>。你想用 curl 发 GET 请求验证 /api/me，选哪条？",
      "options": [
        {
          "text": "只放 token 不放 Bearer",
          "code": "curl -H \"Authorization: $TOKEN\" https://localhost:8080/api/me"
        },
        {
          "text": "把 token 当请求体",
          "code": "curl -d \"$TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "带 Bearer 头请求",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "用 POST 发空请求",
          "code": "curl -X POST http://localhost:8080/api/me"
        }
      ],
      "answer": 2,
      "explain": "受保护接口需要 GET + Authorization 头，格式是 Bearer 加空格加 token，并且本地服务用 http；POST、缺少 Bearer、把 token 放 body 都不符合接口约定。",
      "code": "$ curl -i http://localhost:8080/api/me\nHTTP/1.1 401 Unauthorized"
    },
    {
      "id": "z146-fs-api-auth-command-api-auth-command-09",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 9",
      "prompt": "本地接口要求 Authorization: Bearer <token>。你想用 curl 发 GET 请求验证 /api/me，选哪条？",
      "options": [
        {
          "text": "用 POST 发空请求",
          "code": "curl -X POST http://localhost:8080/api/me"
        },
        {
          "text": "只放 token 不放 Bearer",
          "code": "curl -H \"Authorization: $TOKEN\" https://localhost:8080/api/me"
        },
        {
          "text": "带 Bearer 头请求",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "把 token 当请求体",
          "code": "curl -d \"$TOKEN\" http://localhost:8080/api/me"
        }
      ],
      "answer": 2,
      "explain": "受保护接口需要 GET + Authorization 头，格式是 Bearer 加空格加 token，并且本地服务用 http；POST、缺少 Bearer、把 token 放 body 都不符合接口约定。",
      "code": "$ curl -i http://localhost:8080/api/me\nHTTP/1.1 401 Unauthorized"
    },
    {
      "id": "z146-fs-api-auth-command-api-auth-command-10",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 10",
      "prompt": "本地接口要求 Authorization: Bearer <token>。你想用 curl 发 GET 请求验证 /api/me，选哪条？",
      "options": [
        {
          "text": "把 token 当请求体",
          "code": "curl -d \"$TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "只放 token 不放 Bearer",
          "code": "curl -H \"Authorization: $TOKEN\" https://localhost:8080/api/me"
        },
        {
          "text": "带 Bearer 头请求",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:8080/api/me"
        },
        {
          "text": "用 POST 发空请求",
          "code": "curl -X POST http://localhost:8080/api/me"
        }
      ],
      "answer": 2,
      "explain": "受保护接口需要 GET + Authorization 头，格式是 Bearer 加空格加 token，并且本地服务用 http；POST、缺少 Bearer、把 token 放 body 都不符合接口约定。",
      "code": "$ curl -i http://localhost:8080/api/me\nHTTP/1.1 401 Unauthorized"
    },
    {
      "id": "z146-fs-api-auth-command-auth-command-2-01",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 1",
      "prompt": "环境变量 TOKEN 已存好，想带 Bearer 头请求 /me，选哪条？",
      "options": [
        {
          "text": "只发 OPTIONS",
          "code": "curl -X OPTIONS http://localhost:3000/me"
        },
        {
          "text": "带 Authorization 头",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:3000/me"
        },
        {
          "text": "把 token 放 URL",
          "code": "curl \"http://localhost:3000/me?token=$TOKEN\""
        },
        {
          "text": "不带任何头",
          "code": "curl http://localhost:3000/me"
        }
      ],
      "answer": 1,
      "explain": "标准做法是 Authorization: Bearer <token>。token 放 URL 会进日志和 Referer，不带头会 401，OPTIONS 只是预检。"
    },
    {
      "id": "z146-fs-api-auth-command-auth-command-2-02",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 2",
      "prompt": "环境变量 TOKEN 已存好，想带 Bearer 头请求 /me，选哪条？",
      "options": [
        {
          "text": "只发 OPTIONS",
          "code": "curl -X OPTIONS http://localhost:3000/me"
        },
        {
          "text": "带 Authorization 头",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:3000/me"
        },
        {
          "text": "把 token 放 URL",
          "code": "curl \"http://localhost:3000/me?token=$TOKEN\""
        },
        {
          "text": "不带任何头",
          "code": "curl http://localhost:3000/me"
        }
      ],
      "answer": 1,
      "explain": "标准做法是 Authorization: Bearer <token>。token 放 URL 会进日志和 Referer，不带头会 401，OPTIONS 只是预检。"
    },
    {
      "id": "z146-fs-api-auth-command-auth-command-2-03",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 3",
      "prompt": "环境变量 TOKEN 已存好，想带 Bearer 头请求 /me，选哪条？",
      "options": [
        {
          "text": "把 token 放 URL",
          "code": "curl \"http://localhost:3000/me?token=$TOKEN\""
        },
        {
          "text": "带 Authorization 头",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:3000/me"
        },
        {
          "text": "不带任何头",
          "code": "curl http://localhost:3000/me"
        },
        {
          "text": "只发 OPTIONS",
          "code": "curl -X OPTIONS http://localhost:3000/me"
        }
      ],
      "answer": 1,
      "explain": "标准做法是 Authorization: Bearer <token>。token 放 URL 会进日志和 Referer，不带头会 401，OPTIONS 只是预检。"
    },
    {
      "id": "z146-fs-api-auth-command-auth-command-2-04",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 4",
      "prompt": "环境变量 TOKEN 已存好，想带 Bearer 头请求 /me，选哪条？",
      "options": [
        {
          "text": "不带任何头",
          "code": "curl http://localhost:3000/me"
        },
        {
          "text": "只发 OPTIONS",
          "code": "curl -X OPTIONS http://localhost:3000/me"
        },
        {
          "text": "把 token 放 URL",
          "code": "curl \"http://localhost:3000/me?token=$TOKEN\""
        },
        {
          "text": "带 Authorization 头",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:3000/me"
        }
      ],
      "answer": 3,
      "explain": "标准做法是 Authorization: Bearer <token>。token 放 URL 会进日志和 Referer，不带头会 401，OPTIONS 只是预检。"
    },
    {
      "id": "z146-fs-api-auth-command-auth-command-2-05",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 5",
      "prompt": "环境变量 TOKEN 已存好，想带 Bearer 头请求 /me，选哪条？",
      "options": [
        {
          "text": "不带任何头",
          "code": "curl http://localhost:3000/me"
        },
        {
          "text": "只发 OPTIONS",
          "code": "curl -X OPTIONS http://localhost:3000/me"
        },
        {
          "text": "带 Authorization 头",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:3000/me"
        },
        {
          "text": "把 token 放 URL",
          "code": "curl \"http://localhost:3000/me?token=$TOKEN\""
        }
      ],
      "answer": 2,
      "explain": "标准做法是 Authorization: Bearer <token>。token 放 URL 会进日志和 Referer，不带头会 401，OPTIONS 只是预检。"
    },
    {
      "id": "z146-fs-api-auth-command-auth-command-2-06",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 6",
      "prompt": "环境变量 TOKEN 已存好，想带 Bearer 头请求 /me，选哪条？",
      "options": [
        {
          "text": "不带任何头",
          "code": "curl http://localhost:3000/me"
        },
        {
          "text": "把 token 放 URL",
          "code": "curl \"http://localhost:3000/me?token=$TOKEN\""
        },
        {
          "text": "带 Authorization 头",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:3000/me"
        },
        {
          "text": "只发 OPTIONS",
          "code": "curl -X OPTIONS http://localhost:3000/me"
        }
      ],
      "answer": 2,
      "explain": "标准做法是 Authorization: Bearer <token>。token 放 URL 会进日志和 Referer，不带头会 401，OPTIONS 只是预检。"
    },
    {
      "id": "z146-fs-api-auth-command-auth-command-2-07",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 7",
      "prompt": "环境变量 TOKEN 已存好，想带 Bearer 头请求 /me，选哪条？",
      "options": [
        {
          "text": "带 Authorization 头",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:3000/me"
        },
        {
          "text": "不带任何头",
          "code": "curl http://localhost:3000/me"
        },
        {
          "text": "把 token 放 URL",
          "code": "curl \"http://localhost:3000/me?token=$TOKEN\""
        },
        {
          "text": "只发 OPTIONS",
          "code": "curl -X OPTIONS http://localhost:3000/me"
        }
      ],
      "answer": 0,
      "explain": "标准做法是 Authorization: Bearer <token>。token 放 URL 会进日志和 Referer，不带头会 401，OPTIONS 只是预检。"
    },
    {
      "id": "z146-fs-api-auth-command-auth-command-2-08",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 8",
      "prompt": "环境变量 TOKEN 已存好，想带 Bearer 头请求 /me，选哪条？",
      "options": [
        {
          "text": "不带任何头",
          "code": "curl http://localhost:3000/me"
        },
        {
          "text": "把 token 放 URL",
          "code": "curl \"http://localhost:3000/me?token=$TOKEN\""
        },
        {
          "text": "只发 OPTIONS",
          "code": "curl -X OPTIONS http://localhost:3000/me"
        },
        {
          "text": "带 Authorization 头",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:3000/me"
        }
      ],
      "answer": 3,
      "explain": "标准做法是 Authorization: Bearer <token>。token 放 URL 会进日志和 Referer，不带头会 401，OPTIONS 只是预检。"
    },
    {
      "id": "z146-fs-api-auth-command-auth-command-2-09",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 9",
      "prompt": "环境变量 TOKEN 已存好，想带 Bearer 头请求 /me，选哪条？",
      "options": [
        {
          "text": "不带任何头",
          "code": "curl http://localhost:3000/me"
        },
        {
          "text": "把 token 放 URL",
          "code": "curl \"http://localhost:3000/me?token=$TOKEN\""
        },
        {
          "text": "只发 OPTIONS",
          "code": "curl -X OPTIONS http://localhost:3000/me"
        },
        {
          "text": "带 Authorization 头",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:3000/me"
        }
      ],
      "answer": 3,
      "explain": "标准做法是 Authorization: Bearer <token>。token 放 URL 会进日志和 Referer，不带头会 401，OPTIONS 只是预检。"
    },
    {
      "id": "z146-fs-api-auth-command-auth-command-2-10",
      "subject": "api-auth",
      "type": "command",
      "points": 0.1,
      "title": "带 Bearer Token 调受保护接口 · 变式 10",
      "prompt": "环境变量 TOKEN 已存好，想带 Bearer 头请求 /me，选哪条？",
      "options": [
        {
          "text": "不带任何头",
          "code": "curl http://localhost:3000/me"
        },
        {
          "text": "只发 OPTIONS",
          "code": "curl -X OPTIONS http://localhost:3000/me"
        },
        {
          "text": "把 token 放 URL",
          "code": "curl \"http://localhost:3000/me?token=$TOKEN\""
        },
        {
          "text": "带 Authorization 头",
          "code": "curl -H \"Authorization: Bearer $TOKEN\" http://localhost:3000/me"
        }
      ],
      "answer": 3,
      "explain": "标准做法是 Authorization: Bearer <token>。token 放 URL 会进日志和 Referer，不带头会 401，OPTIONS 只是预检。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-01",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 1",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        }
      ],
      "answer": 2,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-02",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 2",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "前端隐藏管理员按钮"
        }
      ],
      "answer": 0,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-03",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 3",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        }
      ],
      "answer": 0,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-04",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 4",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        }
      ],
      "answer": 2,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-05",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 5",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        }
      ],
      "answer": 2,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-06",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 6",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        }
      ],
      "answer": 1,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-07",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 7",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        }
      ],
      "answer": 2,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-08",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 8",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        }
      ],
      "answer": 1,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-09",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 9",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "前端隐藏管理员按钮"
        }
      ],
      "answer": 1,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-10",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 10",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        }
      ],
      "answer": 3,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-11",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 11",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        }
      ],
      "answer": 3,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-12",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 12",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        }
      ],
      "answer": 1,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-13",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 13",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        }
      ],
      "answer": 1,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-14",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 14",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        }
      ],
      "answer": 2,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-15",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 15",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "前端隐藏管理员按钮"
        }
      ],
      "answer": 2,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-16",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 16",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        }
      ],
      "answer": 3,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-17",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 17",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        }
      ],
      "answer": 0,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-18",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 18",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        }
      ],
      "answer": 2,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-19",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 19",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        }
      ],
      "answer": 3,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-20",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 20",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        }
      ],
      "answer": 0,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-21",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 21",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        }
      ],
      "answer": 3,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-22",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 22",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "前端隐藏管理员按钮"
        }
      ],
      "answer": 2,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-23",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 23",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        }
      ],
      "answer": 3,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-24",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 24",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        }
      ],
      "answer": 2,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-25",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 25",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "前端隐藏管理员按钮"
        }
      ],
      "answer": 0,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-26",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 26",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        }
      ],
      "answer": 2,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-27",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 27",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        }
      ],
      "answer": 2,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-28",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 28",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "前端隐藏管理员按钮"
        }
      ],
      "answer": 0,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-29",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 29",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        }
      ],
      "answer": 2,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-30",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "管理员权限为什么能被伪造？ · 变式 30",
      "prompt": "任何客户端都能调用删除接口，因为权限判断信任了请求体。选正确修复。",
      "code": "app.post('/admin/delete', (req, res) => {\n  const role = req.body.role;\n  if (role === 'admin') return deleteAll();\n  res.status(403).end();\n});",
      "options": [
        {
          "text": "从已验签的 token/session 读取角色，并在服务端校验",
          "code": "const claims = verifyJwt(req.headers.authorization);\nif (claims.role !== 'admin') return res.status(403).end();"
        },
        {
          "text": "前端隐藏管理员按钮"
        },
        {
          "text": "把角色放进 URL 查询参数",
          "code": "const role = req.query.role;"
        },
        {
          "text": "把 role 改名为 isAdmin",
          "code": "const isAdmin = req.body.isAdmin;"
        }
      ],
      "answer": 0,
      "explain": "请求体和查询参数都由客户端控制，不能作为权限依据。必须从服务端验签后的 token/session 取角色，并在真正执行删除前做服务端授权。隐藏按钮只是 UI，不是安全边界。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-01",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 1",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        }
      ],
      "answer": 0,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-02",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 2",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        }
      ],
      "answer": 3,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-03",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 3",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        }
      ],
      "answer": 0,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-04",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 4",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        }
      ],
      "answer": 1,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-05",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 5",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        }
      ],
      "answer": 3,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-06",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 6",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        }
      ],
      "answer": 3,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-07",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 7",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        }
      ],
      "answer": 1,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-08",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 8",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        }
      ],
      "answer": 2,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-09",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 9",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        }
      ],
      "answer": 0,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-10",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 10",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        }
      ],
      "answer": 2,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-11",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 11",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        }
      ],
      "answer": 0,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-12",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 12",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        }
      ],
      "answer": 3,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-13",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 13",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        }
      ],
      "answer": 3,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-14",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 14",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        }
      ],
      "answer": 3,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-15",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 15",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        }
      ],
      "answer": 3,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-16",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 16",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        }
      ],
      "answer": 1,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-17",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 17",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        }
      ],
      "answer": 1,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-18",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 18",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        }
      ],
      "answer": 2,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-19",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 19",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        }
      ],
      "answer": 1,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-20",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 20",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        }
      ],
      "answer": 3,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-21",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 21",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        }
      ],
      "answer": 3,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-22",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 22",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        }
      ],
      "answer": 1,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-23",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 23",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        }
      ],
      "answer": 3,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-24",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 24",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        }
      ],
      "answer": 2,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-25",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 25",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        }
      ],
      "answer": 2,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-26",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 26",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        }
      ],
      "answer": 2,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-27",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 27",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        }
      ],
      "answer": 1,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-28",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 28",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        }
      ],
      "answer": 3,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-29",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 29",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        }
      ],
      "answer": 3,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-api-auth-debug-auth-debug-2-30",
      "subject": "api-auth",
      "type": "debug",
      "points": 0.1,
      "title": "JWT 为什么能被改成管理员？ · 变式 30",
      "prompt": "后端直接信任 token 里的 role，用户改 payload 就变管理员。正确修复是？",
      "code": "const payload = jwt.decode(token);\nif (payload.role === \"admin\") grantAdmin();",
      "options": [
        {
          "text": "验签并校验算法后再读角色",
          "code": "const payload = jwt.verify(token, SECRET, { algorithms: [\"HS256\"] });"
        },
        {
          "text": "把 role 改成前端隐藏字段",
          "code": "<input type=\"hidden\" name=\"role\">"
        },
        {
          "text": "只把 token 存 localStorage",
          "code": "localStorage.setItem(\"token\", token)"
        },
        {
          "text": "加长 token 字符串",
          "code": "token = token + \"x\".repeat(100)"
        }
      ],
      "answer": 0,
      "explain": "jwt.decode 只解码不验签，攻击者可改 payload。必须 jwt.verify 并用固定算法校验签名，角色应以服务端可信数据为准。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-01",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试金字塔的底座是什么？ · 变式 1",
      "prompt": "测试金字塔中，数量最多、运行最快、反馈最直接的通常是哪一层？",
      "options": [
        {
          "text": "压力测试"
        },
        {
          "text": "端到端测试"
        },
        {
          "text": "单元测试"
        },
        {
          "text": "手工回归"
        }
      ],
      "answer": 2,
      "explain": "单元测试隔离小、跑得快、定位准，应该最多。端到端测试覆盖真实链路但慢且脆；手工回归和压测都不能作为日常快速回归的底座。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-02",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试金字塔的底座是什么？ · 变式 2",
      "prompt": "测试金字塔中，数量最多、运行最快、反馈最直接的通常是哪一层？",
      "options": [
        {
          "text": "压力测试"
        },
        {
          "text": "端到端测试"
        },
        {
          "text": "单元测试"
        },
        {
          "text": "手工回归"
        }
      ],
      "answer": 2,
      "explain": "单元测试隔离小、跑得快、定位准，应该最多。端到端测试覆盖真实链路但慢且脆；手工回归和压测都不能作为日常快速回归的底座。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-03",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试金字塔的底座是什么？ · 变式 3",
      "prompt": "测试金字塔中，数量最多、运行最快、反馈最直接的通常是哪一层？",
      "options": [
        {
          "text": "单元测试"
        },
        {
          "text": "端到端测试"
        },
        {
          "text": "手工回归"
        },
        {
          "text": "压力测试"
        }
      ],
      "answer": 0,
      "explain": "单元测试隔离小、跑得快、定位准，应该最多。端到端测试覆盖真实链路但慢且脆；手工回归和压测都不能作为日常快速回归的底座。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-04",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试金字塔的底座是什么？ · 变式 4",
      "prompt": "测试金字塔中，数量最多、运行最快、反馈最直接的通常是哪一层？",
      "options": [
        {
          "text": "手工回归"
        },
        {
          "text": "压力测试"
        },
        {
          "text": "单元测试"
        },
        {
          "text": "端到端测试"
        }
      ],
      "answer": 2,
      "explain": "单元测试隔离小、跑得快、定位准，应该最多。端到端测试覆盖真实链路但慢且脆；手工回归和压测都不能作为日常快速回归的底座。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-05",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试金字塔的底座是什么？ · 变式 5",
      "prompt": "测试金字塔中，数量最多、运行最快、反馈最直接的通常是哪一层？",
      "options": [
        {
          "text": "手工回归"
        },
        {
          "text": "压力测试"
        },
        {
          "text": "端到端测试"
        },
        {
          "text": "单元测试"
        }
      ],
      "answer": 3,
      "explain": "单元测试隔离小、跑得快、定位准，应该最多。端到端测试覆盖真实链路但慢且脆；手工回归和压测都不能作为日常快速回归的底座。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-06",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试金字塔的底座是什么？ · 变式 6",
      "prompt": "测试金字塔中，数量最多、运行最快、反馈最直接的通常是哪一层？",
      "options": [
        {
          "text": "手工回归"
        },
        {
          "text": "单元测试"
        },
        {
          "text": "端到端测试"
        },
        {
          "text": "压力测试"
        }
      ],
      "answer": 1,
      "explain": "单元测试隔离小、跑得快、定位准，应该最多。端到端测试覆盖真实链路但慢且脆；手工回归和压测都不能作为日常快速回归的底座。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-07",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试金字塔的底座是什么？ · 变式 7",
      "prompt": "测试金字塔中，数量最多、运行最快、反馈最直接的通常是哪一层？",
      "options": [
        {
          "text": "端到端测试"
        },
        {
          "text": "手工回归"
        },
        {
          "text": "单元测试"
        },
        {
          "text": "压力测试"
        }
      ],
      "answer": 2,
      "explain": "单元测试隔离小、跑得快、定位准，应该最多。端到端测试覆盖真实链路但慢且脆；手工回归和压测都不能作为日常快速回归的底座。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-08",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试金字塔的底座是什么？ · 变式 8",
      "prompt": "测试金字塔中，数量最多、运行最快、反馈最直接的通常是哪一层？",
      "options": [
        {
          "text": "手工回归"
        },
        {
          "text": "单元测试"
        },
        {
          "text": "压力测试"
        },
        {
          "text": "端到端测试"
        }
      ],
      "answer": 1,
      "explain": "单元测试隔离小、跑得快、定位准，应该最多。端到端测试覆盖真实链路但慢且脆；手工回归和压测都不能作为日常快速回归的底座。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-09",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试金字塔的底座是什么？ · 变式 9",
      "prompt": "测试金字塔中，数量最多、运行最快、反馈最直接的通常是哪一层？",
      "options": [
        {
          "text": "手工回归"
        },
        {
          "text": "单元测试"
        },
        {
          "text": "压力测试"
        },
        {
          "text": "端到端测试"
        }
      ],
      "answer": 1,
      "explain": "单元测试隔离小、跑得快、定位准，应该最多。端到端测试覆盖真实链路但慢且脆；手工回归和压测都不能作为日常快速回归的底座。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-10",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试金字塔的底座是什么？ · 变式 10",
      "prompt": "测试金字塔中，数量最多、运行最快、反馈最直接的通常是哪一层？",
      "options": [
        {
          "text": "手工回归"
        },
        {
          "text": "压力测试"
        },
        {
          "text": "单元测试"
        },
        {
          "text": "端到端测试"
        }
      ],
      "answer": 2,
      "explain": "单元测试隔离小、跑得快、定位准，应该最多。端到端测试覆盖真实链路但慢且脆；手工回归和压测都不能作为日常快速回归的底座。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-2-01",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试之间为什么要隔离？ · 变式 1",
      "prompt": "一个测试改了全局数据库，导致另一个测试偶发失败。最根本的修复原则是？",
      "options": [
        {
          "text": "把失败测试删掉"
        },
        {
          "text": "每个测试自建并清理自己的数据"
        },
        {
          "text": "把所有测试合并成一个"
        },
        {
          "text": "让测试按固定顺序执行"
        }
      ],
      "answer": 1,
      "explain": "测试应独立、可重复。每个测试准备自己的数据并在结束后清理，避免共享状态和顺序依赖；删测试、固定顺序、合并都只是掩盖不稳定。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-2-02",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试之间为什么要隔离？ · 变式 2",
      "prompt": "一个测试改了全局数据库，导致另一个测试偶发失败。最根本的修复原则是？",
      "options": [
        {
          "text": "把所有测试合并成一个"
        },
        {
          "text": "让测试按固定顺序执行"
        },
        {
          "text": "把失败测试删掉"
        },
        {
          "text": "每个测试自建并清理自己的数据"
        }
      ],
      "answer": 3,
      "explain": "测试应独立、可重复。每个测试准备自己的数据并在结束后清理，避免共享状态和顺序依赖；删测试、固定顺序、合并都只是掩盖不稳定。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-2-03",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试之间为什么要隔离？ · 变式 3",
      "prompt": "一个测试改了全局数据库，导致另一个测试偶发失败。最根本的修复原则是？",
      "options": [
        {
          "text": "把失败测试删掉"
        },
        {
          "text": "把所有测试合并成一个"
        },
        {
          "text": "让测试按固定顺序执行"
        },
        {
          "text": "每个测试自建并清理自己的数据"
        }
      ],
      "answer": 3,
      "explain": "测试应独立、可重复。每个测试准备自己的数据并在结束后清理，避免共享状态和顺序依赖；删测试、固定顺序、合并都只是掩盖不稳定。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-2-04",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试之间为什么要隔离？ · 变式 4",
      "prompt": "一个测试改了全局数据库，导致另一个测试偶发失败。最根本的修复原则是？",
      "options": [
        {
          "text": "把失败测试删掉"
        },
        {
          "text": "让测试按固定顺序执行"
        },
        {
          "text": "把所有测试合并成一个"
        },
        {
          "text": "每个测试自建并清理自己的数据"
        }
      ],
      "answer": 3,
      "explain": "测试应独立、可重复。每个测试准备自己的数据并在结束后清理，避免共享状态和顺序依赖；删测试、固定顺序、合并都只是掩盖不稳定。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-2-05",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试之间为什么要隔离？ · 变式 5",
      "prompt": "一个测试改了全局数据库，导致另一个测试偶发失败。最根本的修复原则是？",
      "options": [
        {
          "text": "把失败测试删掉"
        },
        {
          "text": "把所有测试合并成一个"
        },
        {
          "text": "让测试按固定顺序执行"
        },
        {
          "text": "每个测试自建并清理自己的数据"
        }
      ],
      "answer": 3,
      "explain": "测试应独立、可重复。每个测试准备自己的数据并在结束后清理，避免共享状态和顺序依赖；删测试、固定顺序、合并都只是掩盖不稳定。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-2-06",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试之间为什么要隔离？ · 变式 6",
      "prompt": "一个测试改了全局数据库，导致另一个测试偶发失败。最根本的修复原则是？",
      "options": [
        {
          "text": "把所有测试合并成一个"
        },
        {
          "text": "每个测试自建并清理自己的数据"
        },
        {
          "text": "让测试按固定顺序执行"
        },
        {
          "text": "把失败测试删掉"
        }
      ],
      "answer": 1,
      "explain": "测试应独立、可重复。每个测试准备自己的数据并在结束后清理，避免共享状态和顺序依赖；删测试、固定顺序、合并都只是掩盖不稳定。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-2-07",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试之间为什么要隔离？ · 变式 7",
      "prompt": "一个测试改了全局数据库，导致另一个测试偶发失败。最根本的修复原则是？",
      "options": [
        {
          "text": "把失败测试删掉"
        },
        {
          "text": "让测试按固定顺序执行"
        },
        {
          "text": "每个测试自建并清理自己的数据"
        },
        {
          "text": "把所有测试合并成一个"
        }
      ],
      "answer": 2,
      "explain": "测试应独立、可重复。每个测试准备自己的数据并在结束后清理，避免共享状态和顺序依赖；删测试、固定顺序、合并都只是掩盖不稳定。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-2-08",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试之间为什么要隔离？ · 变式 8",
      "prompt": "一个测试改了全局数据库，导致另一个测试偶发失败。最根本的修复原则是？",
      "options": [
        {
          "text": "让测试按固定顺序执行"
        },
        {
          "text": "把所有测试合并成一个"
        },
        {
          "text": "每个测试自建并清理自己的数据"
        },
        {
          "text": "把失败测试删掉"
        }
      ],
      "answer": 2,
      "explain": "测试应独立、可重复。每个测试准备自己的数据并在结束后清理，避免共享状态和顺序依赖；删测试、固定顺序、合并都只是掩盖不稳定。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-2-09",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试之间为什么要隔离？ · 变式 9",
      "prompt": "一个测试改了全局数据库，导致另一个测试偶发失败。最根本的修复原则是？",
      "options": [
        {
          "text": "把失败测试删掉"
        },
        {
          "text": "让测试按固定顺序执行"
        },
        {
          "text": "每个测试自建并清理自己的数据"
        },
        {
          "text": "把所有测试合并成一个"
        }
      ],
      "answer": 2,
      "explain": "测试应独立、可重复。每个测试准备自己的数据并在结束后清理，避免共享状态和顺序依赖；删测试、固定顺序、合并都只是掩盖不稳定。"
    },
    {
      "id": "z146-fs-testing-choice-testing-choice-2-10",
      "subject": "testing",
      "type": "choice",
      "points": 0.1,
      "title": "测试之间为什么要隔离？ · 变式 10",
      "prompt": "一个测试改了全局数据库，导致另一个测试偶发失败。最根本的修复原则是？",
      "options": [
        {
          "text": "把所有测试合并成一个"
        },
        {
          "text": "让测试按固定顺序执行"
        },
        {
          "text": "每个测试自建并清理自己的数据"
        },
        {
          "text": "把失败测试删掉"
        }
      ],
      "answer": 2,
      "explain": "测试应独立、可重复。每个测试准备自己的数据并在结束后清理，避免共享状态和顺序依赖；删测试、固定顺序、合并都只是掩盖不稳定。"
    },
    {
      "id": "z146-fs-testing-command-testing-command-01",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只运行一个失败的测试文件 · 变式 1",
      "prompt": "你在改订单模块，只想运行 src/order.test.js，并看到断言失败详情。选哪条？",
      "options": [
        {
          "text": "单文件运行 Jest",
          "code": "npx jest src/order.test.js --runInBand"
        },
        {
          "text": "启动开发服务",
          "code": "npm run dev"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "直接用 node 执行测试文件",
          "code": "node src/order.test.js"
        }
      ],
      "answer": 0,
      "explain": "Jest 的单文件运行方式是 npx jest 文件路径；--runInBand 让测试串行执行，输出更清楚。npm install 只装依赖，npm run dev 起服务，node 直接执行测试文件通常缺少测试框架上下文。",
      "code": "FAIL src/order.test.js\n  ● calculates total with discount"
    },
    {
      "id": "z146-fs-testing-command-testing-command-02",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只运行一个失败的测试文件 · 变式 2",
      "prompt": "你在改订单模块，只想运行 src/order.test.js，并看到断言失败详情。选哪条？",
      "options": [
        {
          "text": "单文件运行 Jest",
          "code": "npx jest src/order.test.js --runInBand"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "直接用 node 执行测试文件",
          "code": "node src/order.test.js"
        },
        {
          "text": "启动开发服务",
          "code": "npm run dev"
        }
      ],
      "answer": 0,
      "explain": "Jest 的单文件运行方式是 npx jest 文件路径；--runInBand 让测试串行执行，输出更清楚。npm install 只装依赖，npm run dev 起服务，node 直接执行测试文件通常缺少测试框架上下文。",
      "code": "FAIL src/order.test.js\n  ● calculates total with discount"
    },
    {
      "id": "z146-fs-testing-command-testing-command-03",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只运行一个失败的测试文件 · 变式 3",
      "prompt": "你在改订单模块，只想运行 src/order.test.js，并看到断言失败详情。选哪条？",
      "options": [
        {
          "text": "启动开发服务",
          "code": "npm run dev"
        },
        {
          "text": "直接用 node 执行测试文件",
          "code": "node src/order.test.js"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "单文件运行 Jest",
          "code": "npx jest src/order.test.js --runInBand"
        }
      ],
      "answer": 3,
      "explain": "Jest 的单文件运行方式是 npx jest 文件路径；--runInBand 让测试串行执行，输出更清楚。npm install 只装依赖，npm run dev 起服务，node 直接执行测试文件通常缺少测试框架上下文。",
      "code": "FAIL src/order.test.js\n  ● calculates total with discount"
    },
    {
      "id": "z146-fs-testing-command-testing-command-04",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只运行一个失败的测试文件 · 变式 4",
      "prompt": "你在改订单模块，只想运行 src/order.test.js，并看到断言失败详情。选哪条？",
      "options": [
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "直接用 node 执行测试文件",
          "code": "node src/order.test.js"
        },
        {
          "text": "单文件运行 Jest",
          "code": "npx jest src/order.test.js --runInBand"
        },
        {
          "text": "启动开发服务",
          "code": "npm run dev"
        }
      ],
      "answer": 2,
      "explain": "Jest 的单文件运行方式是 npx jest 文件路径；--runInBand 让测试串行执行，输出更清楚。npm install 只装依赖，npm run dev 起服务，node 直接执行测试文件通常缺少测试框架上下文。",
      "code": "FAIL src/order.test.js\n  ● calculates total with discount"
    },
    {
      "id": "z146-fs-testing-command-testing-command-05",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只运行一个失败的测试文件 · 变式 5",
      "prompt": "你在改订单模块，只想运行 src/order.test.js，并看到断言失败详情。选哪条？",
      "options": [
        {
          "text": "直接用 node 执行测试文件",
          "code": "node src/order.test.js"
        },
        {
          "text": "启动开发服务",
          "code": "npm run dev"
        },
        {
          "text": "单文件运行 Jest",
          "code": "npx jest src/order.test.js --runInBand"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        }
      ],
      "answer": 2,
      "explain": "Jest 的单文件运行方式是 npx jest 文件路径；--runInBand 让测试串行执行，输出更清楚。npm install 只装依赖，npm run dev 起服务，node 直接执行测试文件通常缺少测试框架上下文。",
      "code": "FAIL src/order.test.js\n  ● calculates total with discount"
    },
    {
      "id": "z146-fs-testing-command-testing-command-06",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只运行一个失败的测试文件 · 变式 6",
      "prompt": "你在改订单模块，只想运行 src/order.test.js，并看到断言失败详情。选哪条？",
      "options": [
        {
          "text": "单文件运行 Jest",
          "code": "npx jest src/order.test.js --runInBand"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "直接用 node 执行测试文件",
          "code": "node src/order.test.js"
        },
        {
          "text": "启动开发服务",
          "code": "npm run dev"
        }
      ],
      "answer": 0,
      "explain": "Jest 的单文件运行方式是 npx jest 文件路径；--runInBand 让测试串行执行，输出更清楚。npm install 只装依赖，npm run dev 起服务，node 直接执行测试文件通常缺少测试框架上下文。",
      "code": "FAIL src/order.test.js\n  ● calculates total with discount"
    },
    {
      "id": "z146-fs-testing-command-testing-command-07",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只运行一个失败的测试文件 · 变式 7",
      "prompt": "你在改订单模块，只想运行 src/order.test.js，并看到断言失败详情。选哪条？",
      "options": [
        {
          "text": "启动开发服务",
          "code": "npm run dev"
        },
        {
          "text": "直接用 node 执行测试文件",
          "code": "node src/order.test.js"
        },
        {
          "text": "单文件运行 Jest",
          "code": "npx jest src/order.test.js --runInBand"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        }
      ],
      "answer": 2,
      "explain": "Jest 的单文件运行方式是 npx jest 文件路径；--runInBand 让测试串行执行，输出更清楚。npm install 只装依赖，npm run dev 起服务，node 直接执行测试文件通常缺少测试框架上下文。",
      "code": "FAIL src/order.test.js\n  ● calculates total with discount"
    },
    {
      "id": "z146-fs-testing-command-testing-command-08",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只运行一个失败的测试文件 · 变式 8",
      "prompt": "你在改订单模块，只想运行 src/order.test.js，并看到断言失败详情。选哪条？",
      "options": [
        {
          "text": "直接用 node 执行测试文件",
          "code": "node src/order.test.js"
        },
        {
          "text": "启动开发服务",
          "code": "npm run dev"
        },
        {
          "text": "单文件运行 Jest",
          "code": "npx jest src/order.test.js --runInBand"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        }
      ],
      "answer": 2,
      "explain": "Jest 的单文件运行方式是 npx jest 文件路径；--runInBand 让测试串行执行，输出更清楚。npm install 只装依赖，npm run dev 起服务，node 直接执行测试文件通常缺少测试框架上下文。",
      "code": "FAIL src/order.test.js\n  ● calculates total with discount"
    },
    {
      "id": "z146-fs-testing-command-testing-command-09",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只运行一个失败的测试文件 · 变式 9",
      "prompt": "你在改订单模块，只想运行 src/order.test.js，并看到断言失败详情。选哪条？",
      "options": [
        {
          "text": "启动开发服务",
          "code": "npm run dev"
        },
        {
          "text": "单文件运行 Jest",
          "code": "npx jest src/order.test.js --runInBand"
        },
        {
          "text": "直接用 node 执行测试文件",
          "code": "node src/order.test.js"
        },
        {
          "text": "安装依赖",
          "code": "npm install"
        }
      ],
      "answer": 1,
      "explain": "Jest 的单文件运行方式是 npx jest 文件路径；--runInBand 让测试串行执行，输出更清楚。npm install 只装依赖，npm run dev 起服务，node 直接执行测试文件通常缺少测试框架上下文。",
      "code": "FAIL src/order.test.js\n  ● calculates total with discount"
    },
    {
      "id": "z146-fs-testing-command-testing-command-10",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只运行一个失败的测试文件 · 变式 10",
      "prompt": "你在改订单模块，只想运行 src/order.test.js，并看到断言失败详情。选哪条？",
      "options": [
        {
          "text": "安装依赖",
          "code": "npm install"
        },
        {
          "text": "直接用 node 执行测试文件",
          "code": "node src/order.test.js"
        },
        {
          "text": "单文件运行 Jest",
          "code": "npx jest src/order.test.js --runInBand"
        },
        {
          "text": "启动开发服务",
          "code": "npm run dev"
        }
      ],
      "answer": 2,
      "explain": "Jest 的单文件运行方式是 npx jest 文件路径；--runInBand 让测试串行执行，输出更清楚。npm install 只装依赖，npm run dev 起服务，node 直接执行测试文件通常缺少测试框架上下文。",
      "code": "FAIL src/order.test.js\n  ● calculates total with discount"
    },
    {
      "id": "z146-fs-testing-command-testing-command-2-01",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只跑一个 Vitest 文件 · 变式 1",
      "prompt": "项目用 Vitest，只想运行 tests/cart.test.js，选哪条？",
      "options": [
        {
          "text": "跑全部并 watch",
          "code": "npx vitest"
        },
        {
          "text": "指定文件运行",
          "code": "npx vitest run tests/cart.test.js"
        },
        {
          "text": "只构建",
          "code": "npm run build"
        },
        {
          "text": "列出依赖",
          "code": "npm ls"
        }
      ],
      "answer": 1,
      "explain": "vitest run 进入单次运行模式，后面的路径限定测试文件；不带 run 默认 watch 全部。"
    },
    {
      "id": "z146-fs-testing-command-testing-command-2-02",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只跑一个 Vitest 文件 · 变式 2",
      "prompt": "项目用 Vitest，只想运行 tests/cart.test.js，选哪条？",
      "options": [
        {
          "text": "跑全部并 watch",
          "code": "npx vitest"
        },
        {
          "text": "指定文件运行",
          "code": "npx vitest run tests/cart.test.js"
        },
        {
          "text": "只构建",
          "code": "npm run build"
        },
        {
          "text": "列出依赖",
          "code": "npm ls"
        }
      ],
      "answer": 1,
      "explain": "vitest run 进入单次运行模式，后面的路径限定测试文件；不带 run 默认 watch 全部。"
    },
    {
      "id": "z146-fs-testing-command-testing-command-2-03",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只跑一个 Vitest 文件 · 变式 3",
      "prompt": "项目用 Vitest，只想运行 tests/cart.test.js，选哪条？",
      "options": [
        {
          "text": "列出依赖",
          "code": "npm ls"
        },
        {
          "text": "跑全部并 watch",
          "code": "npx vitest"
        },
        {
          "text": "指定文件运行",
          "code": "npx vitest run tests/cart.test.js"
        },
        {
          "text": "只构建",
          "code": "npm run build"
        }
      ],
      "answer": 2,
      "explain": "vitest run 进入单次运行模式，后面的路径限定测试文件；不带 run 默认 watch 全部。"
    },
    {
      "id": "z146-fs-testing-command-testing-command-2-04",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只跑一个 Vitest 文件 · 变式 4",
      "prompt": "项目用 Vitest，只想运行 tests/cart.test.js，选哪条？",
      "options": [
        {
          "text": "列出依赖",
          "code": "npm ls"
        },
        {
          "text": "只构建",
          "code": "npm run build"
        },
        {
          "text": "指定文件运行",
          "code": "npx vitest run tests/cart.test.js"
        },
        {
          "text": "跑全部并 watch",
          "code": "npx vitest"
        }
      ],
      "answer": 2,
      "explain": "vitest run 进入单次运行模式，后面的路径限定测试文件；不带 run 默认 watch 全部。"
    },
    {
      "id": "z146-fs-testing-command-testing-command-2-05",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只跑一个 Vitest 文件 · 变式 5",
      "prompt": "项目用 Vitest，只想运行 tests/cart.test.js，选哪条？",
      "options": [
        {
          "text": "指定文件运行",
          "code": "npx vitest run tests/cart.test.js"
        },
        {
          "text": "列出依赖",
          "code": "npm ls"
        },
        {
          "text": "跑全部并 watch",
          "code": "npx vitest"
        },
        {
          "text": "只构建",
          "code": "npm run build"
        }
      ],
      "answer": 0,
      "explain": "vitest run 进入单次运行模式，后面的路径限定测试文件；不带 run 默认 watch 全部。"
    },
    {
      "id": "z146-fs-testing-command-testing-command-2-06",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只跑一个 Vitest 文件 · 变式 6",
      "prompt": "项目用 Vitest，只想运行 tests/cart.test.js，选哪条？",
      "options": [
        {
          "text": "列出依赖",
          "code": "npm ls"
        },
        {
          "text": "只构建",
          "code": "npm run build"
        },
        {
          "text": "指定文件运行",
          "code": "npx vitest run tests/cart.test.js"
        },
        {
          "text": "跑全部并 watch",
          "code": "npx vitest"
        }
      ],
      "answer": 2,
      "explain": "vitest run 进入单次运行模式，后面的路径限定测试文件；不带 run 默认 watch 全部。"
    },
    {
      "id": "z146-fs-testing-command-testing-command-2-07",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只跑一个 Vitest 文件 · 变式 7",
      "prompt": "项目用 Vitest，只想运行 tests/cart.test.js，选哪条？",
      "options": [
        {
          "text": "跑全部并 watch",
          "code": "npx vitest"
        },
        {
          "text": "列出依赖",
          "code": "npm ls"
        },
        {
          "text": "只构建",
          "code": "npm run build"
        },
        {
          "text": "指定文件运行",
          "code": "npx vitest run tests/cart.test.js"
        }
      ],
      "answer": 3,
      "explain": "vitest run 进入单次运行模式，后面的路径限定测试文件；不带 run 默认 watch 全部。"
    },
    {
      "id": "z146-fs-testing-command-testing-command-2-08",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只跑一个 Vitest 文件 · 变式 8",
      "prompt": "项目用 Vitest，只想运行 tests/cart.test.js，选哪条？",
      "options": [
        {
          "text": "只构建",
          "code": "npm run build"
        },
        {
          "text": "列出依赖",
          "code": "npm ls"
        },
        {
          "text": "跑全部并 watch",
          "code": "npx vitest"
        },
        {
          "text": "指定文件运行",
          "code": "npx vitest run tests/cart.test.js"
        }
      ],
      "answer": 3,
      "explain": "vitest run 进入单次运行模式，后面的路径限定测试文件；不带 run 默认 watch 全部。"
    },
    {
      "id": "z146-fs-testing-command-testing-command-2-09",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只跑一个 Vitest 文件 · 变式 9",
      "prompt": "项目用 Vitest，只想运行 tests/cart.test.js，选哪条？",
      "options": [
        {
          "text": "列出依赖",
          "code": "npm ls"
        },
        {
          "text": "指定文件运行",
          "code": "npx vitest run tests/cart.test.js"
        },
        {
          "text": "跑全部并 watch",
          "code": "npx vitest"
        },
        {
          "text": "只构建",
          "code": "npm run build"
        }
      ],
      "answer": 1,
      "explain": "vitest run 进入单次运行模式，后面的路径限定测试文件；不带 run 默认 watch 全部。"
    },
    {
      "id": "z146-fs-testing-command-testing-command-2-10",
      "subject": "testing",
      "type": "command",
      "points": 0.1,
      "title": "只跑一个 Vitest 文件 · 变式 10",
      "prompt": "项目用 Vitest，只想运行 tests/cart.test.js，选哪条？",
      "options": [
        {
          "text": "指定文件运行",
          "code": "npx vitest run tests/cart.test.js"
        },
        {
          "text": "只构建",
          "code": "npm run build"
        },
        {
          "text": "列出依赖",
          "code": "npm ls"
        },
        {
          "text": "跑全部并 watch",
          "code": "npx vitest"
        }
      ],
      "answer": 0,
      "explain": "vitest run 进入单次运行模式，后面的路径限定测试文件；不带 run 默认 watch 全部。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-01",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 1",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        }
      ],
      "answer": 1,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-02",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 2",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        }
      ],
      "answer": 3,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-03",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 3",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        }
      ],
      "answer": 2,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-04",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 4",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        }
      ],
      "answer": 1,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-05",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 5",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        }
      ],
      "answer": 2,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-06",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 6",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        }
      ],
      "answer": 1,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-07",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 7",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        }
      ],
      "answer": 0,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-08",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 8",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        }
      ],
      "answer": 3,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-09",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 9",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        }
      ],
      "answer": 3,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-10",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 10",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        }
      ],
      "answer": 0,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-11",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 11",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        }
      ],
      "answer": 1,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-12",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 12",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        }
      ],
      "answer": 3,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-13",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 13",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        }
      ],
      "answer": 1,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-14",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 14",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        }
      ],
      "answer": 0,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-15",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 15",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        }
      ],
      "answer": 1,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-16",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 16",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        }
      ],
      "answer": 2,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-17",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 17",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        }
      ],
      "answer": 2,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-18",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 18",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        }
      ],
      "answer": 1,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-19",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 19",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        }
      ],
      "answer": 1,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-20",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 20",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        }
      ],
      "answer": 1,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-21",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 21",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        }
      ],
      "answer": 1,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-22",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 22",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        }
      ],
      "answer": 1,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-23",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 23",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        }
      ],
      "answer": 3,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-24",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 24",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        }
      ],
      "answer": 2,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-25",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 25",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        }
      ],
      "answer": 0,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-26",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 26",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        }
      ],
      "answer": 3,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-27",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 27",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        }
      ],
      "answer": 3,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-28",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 28",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        }
      ],
      "answer": 1,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-29",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 29",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        }
      ],
      "answer": 3,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-30",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "这个异步测试为什么失败？ · 变式 30",
      "prompt": "断言总是失败，因为 fetchUser 返回 Promise。选正确补丁。",
      "code": "it('returns user name', () => {\n  const result = fetchUser(1);\n  expect(result.name).toBe('Ada');\n});",
      "options": [
        {
          "text": "把 toBe 改成 toEqual",
          "code": "expect(result.name).toEqual('Ada');"
        },
        {
          "text": "把测试改成 async，并 await 结果",
          "code": "it('returns user name', async () => {\n  const result = await fetchUser(1);\n  expect(result.name).toBe('Ada');\n});"
        },
        {
          "text": "给 fetchUser 套一层 jest.fn()",
          "code": "const fetchUser = jest.fn();"
        },
        {
          "text": "直接在 Promise 上取属性",
          "code": "expect(result.name).resolves.toBe('Ada');"
        }
      ],
      "answer": 1,
      "explain": "fetchUser 返回 Promise，result.name 是 undefined。必须 await 后再断言；toEqual 不改变对象类型；只 mock 不 await 仍然拿不到值；resolves 要用在 Promise 本身，而不是 result.name。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-01",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 1",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        }
      ],
      "answer": 2,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-02",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 2",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        }
      ],
      "answer": 1,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-03",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 3",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        }
      ],
      "answer": 2,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-04",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 4",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        }
      ],
      "answer": 0,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-05",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 5",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        }
      ],
      "answer": 3,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-06",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 6",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        }
      ],
      "answer": 1,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-07",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 7",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        }
      ],
      "answer": 3,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-08",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 8",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        }
      ],
      "answer": 3,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-09",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 9",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        }
      ],
      "answer": 3,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-10",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 10",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        }
      ],
      "answer": 0,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-11",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 11",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        }
      ],
      "answer": 1,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-12",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 12",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        }
      ],
      "answer": 0,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-13",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 13",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        }
      ],
      "answer": 3,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-14",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 14",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        }
      ],
      "answer": 1,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-15",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 15",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        }
      ],
      "answer": 1,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-16",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 16",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        }
      ],
      "answer": 1,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-17",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 17",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        }
      ],
      "answer": 1,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-18",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 18",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        }
      ],
      "answer": 3,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-19",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 19",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        }
      ],
      "answer": 1,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-20",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 20",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        }
      ],
      "answer": 2,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-21",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 21",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        }
      ],
      "answer": 0,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-22",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 22",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        }
      ],
      "answer": 1,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-23",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 23",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        }
      ],
      "answer": 0,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-24",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 24",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        }
      ],
      "answer": 1,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-25",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 25",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        }
      ],
      "answer": 0,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-26",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 26",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        }
      ],
      "answer": 3,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-27",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 27",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        }
      ],
      "answer": 3,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-28",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 28",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        },
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        }
      ],
      "answer": 1,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-29",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 29",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        }
      ],
      "answer": 0,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-testing-debug-testing-debug-2-30",
      "subject": "testing",
      "type": "debug",
      "points": 0.1,
      "title": "异步测试为什么总在断言前结束？ · 变式 30",
      "prompt": "测试里调用了异步函数但没有等待，断言在数据返回前就执行。选正确补丁。",
      "code": "it(\"loads user\", () => {\n  fetchUser(1).then(user => {\n    expect(user.name).toBe(\"Ada\");\n  });\n});",
      "options": [
        {
          "text": "把测试改成 async 并 await",
          "code": "it(\"loads user\", async () => {\n  const user = await fetchUser(1);\n  expect(user.name).toBe(\"Ada\");\n});"
        },
        {
          "text": "增加 setTimeout 10 秒",
          "code": "setTimeout(() => {}, 10000)"
        },
        {
          "text": "删掉断言",
          "code": "// expect(...)"
        },
        {
          "text": "把 expect 移到 then 外",
          "code": "expect(true).toBe(true);"
        }
      ],
      "answer": 0,
      "explain": "测试函数必须返回 Promise 或用 async/await，测试框架才会等异步完成；只靠 then 而不 return，测试会提前结束并通过。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-01",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "Dockerfile 为什么要先拷 lockfile？ · 变式 1",
      "prompt": "Dockerfile 先 COPY package*.json，再 RUN npm ci，最后 COPY . .。这样做的主要目的是？",
      "options": [
        {
          "text": "减少镜像里的 Node 版本"
        },
        {
          "text": "让依赖层在源码变化时仍能命中构建缓存"
        },
        {
          "text": "自动生成 package-lock.json"
        },
        {
          "text": "让容器不需要 EXPOSE"
        }
      ],
      "answer": 1,
      "explain": "Docker 按层缓存。依赖清单没变时，npm ci 这一层可以复用；只有业务源码变化时，才执行最后的 COPY . .。这不改变 Node 版本，也不会自动生成 lockfile，更不替代 EXPOSE。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-02",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "Dockerfile 为什么要先拷 lockfile？ · 变式 2",
      "prompt": "Dockerfile 先 COPY package*.json，再 RUN npm ci，最后 COPY . .。这样做的主要目的是？",
      "options": [
        {
          "text": "自动生成 package-lock.json"
        },
        {
          "text": "让容器不需要 EXPOSE"
        },
        {
          "text": "减少镜像里的 Node 版本"
        },
        {
          "text": "让依赖层在源码变化时仍能命中构建缓存"
        }
      ],
      "answer": 3,
      "explain": "Docker 按层缓存。依赖清单没变时，npm ci 这一层可以复用；只有业务源码变化时，才执行最后的 COPY . .。这不改变 Node 版本，也不会自动生成 lockfile，更不替代 EXPOSE。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-03",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "Dockerfile 为什么要先拷 lockfile？ · 变式 3",
      "prompt": "Dockerfile 先 COPY package*.json，再 RUN npm ci，最后 COPY . .。这样做的主要目的是？",
      "options": [
        {
          "text": "自动生成 package-lock.json"
        },
        {
          "text": "减少镜像里的 Node 版本"
        },
        {
          "text": "让依赖层在源码变化时仍能命中构建缓存"
        },
        {
          "text": "让容器不需要 EXPOSE"
        }
      ],
      "answer": 2,
      "explain": "Docker 按层缓存。依赖清单没变时，npm ci 这一层可以复用；只有业务源码变化时，才执行最后的 COPY . .。这不改变 Node 版本，也不会自动生成 lockfile，更不替代 EXPOSE。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-04",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "Dockerfile 为什么要先拷 lockfile？ · 变式 4",
      "prompt": "Dockerfile 先 COPY package*.json，再 RUN npm ci，最后 COPY . .。这样做的主要目的是？",
      "options": [
        {
          "text": "让容器不需要 EXPOSE"
        },
        {
          "text": "让依赖层在源码变化时仍能命中构建缓存"
        },
        {
          "text": "减少镜像里的 Node 版本"
        },
        {
          "text": "自动生成 package-lock.json"
        }
      ],
      "answer": 1,
      "explain": "Docker 按层缓存。依赖清单没变时，npm ci 这一层可以复用；只有业务源码变化时，才执行最后的 COPY . .。这不改变 Node 版本，也不会自动生成 lockfile，更不替代 EXPOSE。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-05",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "Dockerfile 为什么要先拷 lockfile？ · 变式 5",
      "prompt": "Dockerfile 先 COPY package*.json，再 RUN npm ci，最后 COPY . .。这样做的主要目的是？",
      "options": [
        {
          "text": "让容器不需要 EXPOSE"
        },
        {
          "text": "减少镜像里的 Node 版本"
        },
        {
          "text": "让依赖层在源码变化时仍能命中构建缓存"
        },
        {
          "text": "自动生成 package-lock.json"
        }
      ],
      "answer": 2,
      "explain": "Docker 按层缓存。依赖清单没变时，npm ci 这一层可以复用；只有业务源码变化时，才执行最后的 COPY . .。这不改变 Node 版本，也不会自动生成 lockfile，更不替代 EXPOSE。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-06",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "Dockerfile 为什么要先拷 lockfile？ · 变式 6",
      "prompt": "Dockerfile 先 COPY package*.json，再 RUN npm ci，最后 COPY . .。这样做的主要目的是？",
      "options": [
        {
          "text": "让容器不需要 EXPOSE"
        },
        {
          "text": "让依赖层在源码变化时仍能命中构建缓存"
        },
        {
          "text": "自动生成 package-lock.json"
        },
        {
          "text": "减少镜像里的 Node 版本"
        }
      ],
      "answer": 1,
      "explain": "Docker 按层缓存。依赖清单没变时，npm ci 这一层可以复用；只有业务源码变化时，才执行最后的 COPY . .。这不改变 Node 版本，也不会自动生成 lockfile，更不替代 EXPOSE。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-07",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "Dockerfile 为什么要先拷 lockfile？ · 变式 7",
      "prompt": "Dockerfile 先 COPY package*.json，再 RUN npm ci，最后 COPY . .。这样做的主要目的是？",
      "options": [
        {
          "text": "让依赖层在源码变化时仍能命中构建缓存"
        },
        {
          "text": "自动生成 package-lock.json"
        },
        {
          "text": "减少镜像里的 Node 版本"
        },
        {
          "text": "让容器不需要 EXPOSE"
        }
      ],
      "answer": 0,
      "explain": "Docker 按层缓存。依赖清单没变时，npm ci 这一层可以复用；只有业务源码变化时，才执行最后的 COPY . .。这不改变 Node 版本，也不会自动生成 lockfile，更不替代 EXPOSE。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-08",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "Dockerfile 为什么要先拷 lockfile？ · 变式 8",
      "prompt": "Dockerfile 先 COPY package*.json，再 RUN npm ci，最后 COPY . .。这样做的主要目的是？",
      "options": [
        {
          "text": "让容器不需要 EXPOSE"
        },
        {
          "text": "减少镜像里的 Node 版本"
        },
        {
          "text": "自动生成 package-lock.json"
        },
        {
          "text": "让依赖层在源码变化时仍能命中构建缓存"
        }
      ],
      "answer": 3,
      "explain": "Docker 按层缓存。依赖清单没变时，npm ci 这一层可以复用；只有业务源码变化时，才执行最后的 COPY . .。这不改变 Node 版本，也不会自动生成 lockfile，更不替代 EXPOSE。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-09",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "Dockerfile 为什么要先拷 lockfile？ · 变式 9",
      "prompt": "Dockerfile 先 COPY package*.json，再 RUN npm ci，最后 COPY . .。这样做的主要目的是？",
      "options": [
        {
          "text": "减少镜像里的 Node 版本"
        },
        {
          "text": "让容器不需要 EXPOSE"
        },
        {
          "text": "自动生成 package-lock.json"
        },
        {
          "text": "让依赖层在源码变化时仍能命中构建缓存"
        }
      ],
      "answer": 3,
      "explain": "Docker 按层缓存。依赖清单没变时，npm ci 这一层可以复用；只有业务源码变化时，才执行最后的 COPY . .。这不改变 Node 版本，也不会自动生成 lockfile，更不替代 EXPOSE。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-10",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "Dockerfile 为什么要先拷 lockfile？ · 变式 10",
      "prompt": "Dockerfile 先 COPY package*.json，再 RUN npm ci，最后 COPY . .。这样做的主要目的是？",
      "options": [
        {
          "text": "让依赖层在源码变化时仍能命中构建缓存"
        },
        {
          "text": "让容器不需要 EXPOSE"
        },
        {
          "text": "减少镜像里的 Node 版本"
        },
        {
          "text": "自动生成 package-lock.json"
        }
      ],
      "answer": 0,
      "explain": "Docker 按层缓存。依赖清单没变时，npm ci 这一层可以复用；只有业务源码变化时，才执行最后的 COPY . .。这不改变 Node 版本，也不会自动生成 lockfile，更不替代 EXPOSE。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-2-01",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "多阶段构建主要解决什么？ · 变式 1",
      "prompt": "Node 应用镜像很大，想只把构建产物和运行时依赖带进最终镜像。优先用？",
      "options": [
        {
          "text": "给镜像加 latest 标签"
        },
        {
          "text": "把所有文件都 COPY 进去"
        },
        {
          "text": "多阶段 Dockerfile，构建阶段与运行阶段分离"
        },
        {
          "text": "在容器里装 777 权限"
        }
      ],
      "answer": 2,
      "explain": "多阶段构建先用带编译工具的阶段构建，再 COPY --from 只复制产物到精简运行镜像，能显著减小体积和攻击面。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-2-02",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "多阶段构建主要解决什么？ · 变式 2",
      "prompt": "Node 应用镜像很大，想只把构建产物和运行时依赖带进最终镜像。优先用？",
      "options": [
        {
          "text": "给镜像加 latest 标签"
        },
        {
          "text": "多阶段 Dockerfile，构建阶段与运行阶段分离"
        },
        {
          "text": "在容器里装 777 权限"
        },
        {
          "text": "把所有文件都 COPY 进去"
        }
      ],
      "answer": 1,
      "explain": "多阶段构建先用带编译工具的阶段构建，再 COPY --from 只复制产物到精简运行镜像，能显著减小体积和攻击面。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-2-03",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "多阶段构建主要解决什么？ · 变式 3",
      "prompt": "Node 应用镜像很大，想只把构建产物和运行时依赖带进最终镜像。优先用？",
      "options": [
        {
          "text": "把所有文件都 COPY 进去"
        },
        {
          "text": "在容器里装 777 权限"
        },
        {
          "text": "多阶段 Dockerfile，构建阶段与运行阶段分离"
        },
        {
          "text": "给镜像加 latest 标签"
        }
      ],
      "answer": 2,
      "explain": "多阶段构建先用带编译工具的阶段构建，再 COPY --from 只复制产物到精简运行镜像，能显著减小体积和攻击面。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-2-04",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "多阶段构建主要解决什么？ · 变式 4",
      "prompt": "Node 应用镜像很大，想只把构建产物和运行时依赖带进最终镜像。优先用？",
      "options": [
        {
          "text": "多阶段 Dockerfile，构建阶段与运行阶段分离"
        },
        {
          "text": "在容器里装 777 权限"
        },
        {
          "text": "给镜像加 latest 标签"
        },
        {
          "text": "把所有文件都 COPY 进去"
        }
      ],
      "answer": 0,
      "explain": "多阶段构建先用带编译工具的阶段构建，再 COPY --from 只复制产物到精简运行镜像，能显著减小体积和攻击面。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-2-05",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "多阶段构建主要解决什么？ · 变式 5",
      "prompt": "Node 应用镜像很大，想只把构建产物和运行时依赖带进最终镜像。优先用？",
      "options": [
        {
          "text": "在容器里装 777 权限"
        },
        {
          "text": "把所有文件都 COPY 进去"
        },
        {
          "text": "给镜像加 latest 标签"
        },
        {
          "text": "多阶段 Dockerfile，构建阶段与运行阶段分离"
        }
      ],
      "answer": 3,
      "explain": "多阶段构建先用带编译工具的阶段构建，再 COPY --from 只复制产物到精简运行镜像，能显著减小体积和攻击面。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-2-06",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "多阶段构建主要解决什么？ · 变式 6",
      "prompt": "Node 应用镜像很大，想只把构建产物和运行时依赖带进最终镜像。优先用？",
      "options": [
        {
          "text": "给镜像加 latest 标签"
        },
        {
          "text": "多阶段 Dockerfile，构建阶段与运行阶段分离"
        },
        {
          "text": "在容器里装 777 权限"
        },
        {
          "text": "把所有文件都 COPY 进去"
        }
      ],
      "answer": 1,
      "explain": "多阶段构建先用带编译工具的阶段构建，再 COPY --from 只复制产物到精简运行镜像，能显著减小体积和攻击面。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-2-07",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "多阶段构建主要解决什么？ · 变式 7",
      "prompt": "Node 应用镜像很大，想只把构建产物和运行时依赖带进最终镜像。优先用？",
      "options": [
        {
          "text": "把所有文件都 COPY 进去"
        },
        {
          "text": "在容器里装 777 权限"
        },
        {
          "text": "给镜像加 latest 标签"
        },
        {
          "text": "多阶段 Dockerfile，构建阶段与运行阶段分离"
        }
      ],
      "answer": 3,
      "explain": "多阶段构建先用带编译工具的阶段构建，再 COPY --from 只复制产物到精简运行镜像，能显著减小体积和攻击面。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-2-08",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "多阶段构建主要解决什么？ · 变式 8",
      "prompt": "Node 应用镜像很大，想只把构建产物和运行时依赖带进最终镜像。优先用？",
      "options": [
        {
          "text": "在容器里装 777 权限"
        },
        {
          "text": "把所有文件都 COPY 进去"
        },
        {
          "text": "给镜像加 latest 标签"
        },
        {
          "text": "多阶段 Dockerfile，构建阶段与运行阶段分离"
        }
      ],
      "answer": 3,
      "explain": "多阶段构建先用带编译工具的阶段构建，再 COPY --from 只复制产物到精简运行镜像，能显著减小体积和攻击面。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-2-09",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "多阶段构建主要解决什么？ · 变式 9",
      "prompt": "Node 应用镜像很大，想只把构建产物和运行时依赖带进最终镜像。优先用？",
      "options": [
        {
          "text": "把所有文件都 COPY 进去"
        },
        {
          "text": "给镜像加 latest 标签"
        },
        {
          "text": "在容器里装 777 权限"
        },
        {
          "text": "多阶段 Dockerfile，构建阶段与运行阶段分离"
        }
      ],
      "answer": 3,
      "explain": "多阶段构建先用带编译工具的阶段构建，再 COPY --from 只复制产物到精简运行镜像，能显著减小体积和攻击面。"
    },
    {
      "id": "z146-fs-devops-choice-devops-choice-2-10",
      "subject": "devops",
      "type": "choice",
      "points": 0.1,
      "title": "多阶段构建主要解决什么？ · 变式 10",
      "prompt": "Node 应用镜像很大，想只把构建产物和运行时依赖带进最终镜像。优先用？",
      "options": [
        {
          "text": "多阶段 Dockerfile，构建阶段与运行阶段分离"
        },
        {
          "text": "在容器里装 777 权限"
        },
        {
          "text": "给镜像加 latest 标签"
        },
        {
          "text": "把所有文件都 COPY 进去"
        }
      ],
      "answer": 0,
      "explain": "多阶段构建先用带编译工具的阶段构建，再 COPY --from 只复制产物到精简运行镜像，能显著减小体积和攻击面。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-01",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 后重建服务 · 变式 1",
      "prompt": "刚修改 Dockerfile 和 compose.yml，想让服务在后台用新镜像重建并启动，选哪条？",
      "options": [
        {
          "text": "列出容器状态",
          "code": "docker compose ps"
        },
        {
          "text": "停掉服务栈",
          "code": "docker compose down"
        },
        {
          "text": "重建并后台启动",
          "code": "docker compose up -d --build"
        },
        {
          "text": "跟踪服务日志",
          "code": "docker compose logs -f"
        }
      ],
      "answer": 2,
      "explain": "docker compose up -d --build 会先重建镜像再后台启动；down 只停服务，logs 只看日志，ps 只列状态，都不会应用 Dockerfile 改动。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-02",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 后重建服务 · 变式 2",
      "prompt": "刚修改 Dockerfile 和 compose.yml，想让服务在后台用新镜像重建并启动，选哪条？",
      "options": [
        {
          "text": "列出容器状态",
          "code": "docker compose ps"
        },
        {
          "text": "停掉服务栈",
          "code": "docker compose down"
        },
        {
          "text": "重建并后台启动",
          "code": "docker compose up -d --build"
        },
        {
          "text": "跟踪服务日志",
          "code": "docker compose logs -f"
        }
      ],
      "answer": 2,
      "explain": "docker compose up -d --build 会先重建镜像再后台启动；down 只停服务，logs 只看日志，ps 只列状态，都不会应用 Dockerfile 改动。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-03",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 后重建服务 · 变式 3",
      "prompt": "刚修改 Dockerfile 和 compose.yml，想让服务在后台用新镜像重建并启动，选哪条？",
      "options": [
        {
          "text": "重建并后台启动",
          "code": "docker compose up -d --build"
        },
        {
          "text": "停掉服务栈",
          "code": "docker compose down"
        },
        {
          "text": "跟踪服务日志",
          "code": "docker compose logs -f"
        },
        {
          "text": "列出容器状态",
          "code": "docker compose ps"
        }
      ],
      "answer": 0,
      "explain": "docker compose up -d --build 会先重建镜像再后台启动；down 只停服务，logs 只看日志，ps 只列状态，都不会应用 Dockerfile 改动。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-04",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 后重建服务 · 变式 4",
      "prompt": "刚修改 Dockerfile 和 compose.yml，想让服务在后台用新镜像重建并启动，选哪条？",
      "options": [
        {
          "text": "跟踪服务日志",
          "code": "docker compose logs -f"
        },
        {
          "text": "列出容器状态",
          "code": "docker compose ps"
        },
        {
          "text": "重建并后台启动",
          "code": "docker compose up -d --build"
        },
        {
          "text": "停掉服务栈",
          "code": "docker compose down"
        }
      ],
      "answer": 2,
      "explain": "docker compose up -d --build 会先重建镜像再后台启动；down 只停服务，logs 只看日志，ps 只列状态，都不会应用 Dockerfile 改动。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-05",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 后重建服务 · 变式 5",
      "prompt": "刚修改 Dockerfile 和 compose.yml，想让服务在后台用新镜像重建并启动，选哪条？",
      "options": [
        {
          "text": "跟踪服务日志",
          "code": "docker compose logs -f"
        },
        {
          "text": "列出容器状态",
          "code": "docker compose ps"
        },
        {
          "text": "停掉服务栈",
          "code": "docker compose down"
        },
        {
          "text": "重建并后台启动",
          "code": "docker compose up -d --build"
        }
      ],
      "answer": 3,
      "explain": "docker compose up -d --build 会先重建镜像再后台启动；down 只停服务，logs 只看日志，ps 只列状态，都不会应用 Dockerfile 改动。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-06",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 后重建服务 · 变式 6",
      "prompt": "刚修改 Dockerfile 和 compose.yml，想让服务在后台用新镜像重建并启动，选哪条？",
      "options": [
        {
          "text": "跟踪服务日志",
          "code": "docker compose logs -f"
        },
        {
          "text": "重建并后台启动",
          "code": "docker compose up -d --build"
        },
        {
          "text": "停掉服务栈",
          "code": "docker compose down"
        },
        {
          "text": "列出容器状态",
          "code": "docker compose ps"
        }
      ],
      "answer": 1,
      "explain": "docker compose up -d --build 会先重建镜像再后台启动；down 只停服务，logs 只看日志，ps 只列状态，都不会应用 Dockerfile 改动。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-07",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 后重建服务 · 变式 7",
      "prompt": "刚修改 Dockerfile 和 compose.yml，想让服务在后台用新镜像重建并启动，选哪条？",
      "options": [
        {
          "text": "停掉服务栈",
          "code": "docker compose down"
        },
        {
          "text": "跟踪服务日志",
          "code": "docker compose logs -f"
        },
        {
          "text": "重建并后台启动",
          "code": "docker compose up -d --build"
        },
        {
          "text": "列出容器状态",
          "code": "docker compose ps"
        }
      ],
      "answer": 2,
      "explain": "docker compose up -d --build 会先重建镜像再后台启动；down 只停服务，logs 只看日志，ps 只列状态，都不会应用 Dockerfile 改动。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-08",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 后重建服务 · 变式 8",
      "prompt": "刚修改 Dockerfile 和 compose.yml，想让服务在后台用新镜像重建并启动，选哪条？",
      "options": [
        {
          "text": "跟踪服务日志",
          "code": "docker compose logs -f"
        },
        {
          "text": "重建并后台启动",
          "code": "docker compose up -d --build"
        },
        {
          "text": "列出容器状态",
          "code": "docker compose ps"
        },
        {
          "text": "停掉服务栈",
          "code": "docker compose down"
        }
      ],
      "answer": 1,
      "explain": "docker compose up -d --build 会先重建镜像再后台启动；down 只停服务，logs 只看日志，ps 只列状态，都不会应用 Dockerfile 改动。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-09",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 后重建服务 · 变式 9",
      "prompt": "刚修改 Dockerfile 和 compose.yml，想让服务在后台用新镜像重建并启动，选哪条？",
      "options": [
        {
          "text": "跟踪服务日志",
          "code": "docker compose logs -f"
        },
        {
          "text": "重建并后台启动",
          "code": "docker compose up -d --build"
        },
        {
          "text": "列出容器状态",
          "code": "docker compose ps"
        },
        {
          "text": "停掉服务栈",
          "code": "docker compose down"
        }
      ],
      "answer": 1,
      "explain": "docker compose up -d --build 会先重建镜像再后台启动；down 只停服务，logs 只看日志，ps 只列状态，都不会应用 Dockerfile 改动。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-10",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 后重建服务 · 变式 10",
      "prompt": "刚修改 Dockerfile 和 compose.yml，想让服务在后台用新镜像重建并启动，选哪条？",
      "options": [
        {
          "text": "跟踪服务日志",
          "code": "docker compose logs -f"
        },
        {
          "text": "列出容器状态",
          "code": "docker compose ps"
        },
        {
          "text": "重建并后台启动",
          "code": "docker compose up -d --build"
        },
        {
          "text": "停掉服务栈",
          "code": "docker compose down"
        }
      ],
      "answer": 2,
      "explain": "docker compose up -d --build 会先重建镜像再后台启动；down 只停服务，logs 只看日志，ps 只列状态，都不会应用 Dockerfile 改动。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-2-01",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 重建并启动 · 变式 1",
      "prompt": "Compose 里改了 api 的 Dockerfile，想让 api 重新构建并后台启动，选哪条？",
      "options": [
        {
          "text": "只停所有服务",
          "code": "docker compose down"
        },
        {
          "text": "重建 api 并后台启动",
          "code": "docker compose up -d --build api"
        },
        {
          "text": "只列镜像",
          "code": "docker images"
        },
        {
          "text": "只看日志",
          "code": "docker compose logs api"
        }
      ],
      "answer": 1,
      "explain": "up -d --build api 会重建 api 镜像并在后台启动；down 只停服务，logs/images 不会应用新构建。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-2-02",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 重建并启动 · 变式 2",
      "prompt": "Compose 里改了 api 的 Dockerfile，想让 api 重新构建并后台启动，选哪条？",
      "options": [
        {
          "text": "只列镜像",
          "code": "docker images"
        },
        {
          "text": "只看日志",
          "code": "docker compose logs api"
        },
        {
          "text": "只停所有服务",
          "code": "docker compose down"
        },
        {
          "text": "重建 api 并后台启动",
          "code": "docker compose up -d --build api"
        }
      ],
      "answer": 3,
      "explain": "up -d --build api 会重建 api 镜像并在后台启动；down 只停服务，logs/images 不会应用新构建。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-2-03",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 重建并启动 · 变式 3",
      "prompt": "Compose 里改了 api 的 Dockerfile，想让 api 重新构建并后台启动，选哪条？",
      "options": [
        {
          "text": "只停所有服务",
          "code": "docker compose down"
        },
        {
          "text": "只列镜像",
          "code": "docker images"
        },
        {
          "text": "只看日志",
          "code": "docker compose logs api"
        },
        {
          "text": "重建 api 并后台启动",
          "code": "docker compose up -d --build api"
        }
      ],
      "answer": 3,
      "explain": "up -d --build api 会重建 api 镜像并在后台启动；down 只停服务，logs/images 不会应用新构建。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-2-04",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 重建并启动 · 变式 4",
      "prompt": "Compose 里改了 api 的 Dockerfile，想让 api 重新构建并后台启动，选哪条？",
      "options": [
        {
          "text": "只停所有服务",
          "code": "docker compose down"
        },
        {
          "text": "只看日志",
          "code": "docker compose logs api"
        },
        {
          "text": "只列镜像",
          "code": "docker images"
        },
        {
          "text": "重建 api 并后台启动",
          "code": "docker compose up -d --build api"
        }
      ],
      "answer": 3,
      "explain": "up -d --build api 会重建 api 镜像并在后台启动；down 只停服务，logs/images 不会应用新构建。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-2-05",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 重建并启动 · 变式 5",
      "prompt": "Compose 里改了 api 的 Dockerfile，想让 api 重新构建并后台启动，选哪条？",
      "options": [
        {
          "text": "只停所有服务",
          "code": "docker compose down"
        },
        {
          "text": "只列镜像",
          "code": "docker images"
        },
        {
          "text": "只看日志",
          "code": "docker compose logs api"
        },
        {
          "text": "重建 api 并后台启动",
          "code": "docker compose up -d --build api"
        }
      ],
      "answer": 3,
      "explain": "up -d --build api 会重建 api 镜像并在后台启动；down 只停服务，logs/images 不会应用新构建。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-2-06",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 重建并启动 · 变式 6",
      "prompt": "Compose 里改了 api 的 Dockerfile，想让 api 重新构建并后台启动，选哪条？",
      "options": [
        {
          "text": "只列镜像",
          "code": "docker images"
        },
        {
          "text": "重建 api 并后台启动",
          "code": "docker compose up -d --build api"
        },
        {
          "text": "只看日志",
          "code": "docker compose logs api"
        },
        {
          "text": "只停所有服务",
          "code": "docker compose down"
        }
      ],
      "answer": 1,
      "explain": "up -d --build api 会重建 api 镜像并在后台启动；down 只停服务，logs/images 不会应用新构建。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-2-07",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 重建并启动 · 变式 7",
      "prompt": "Compose 里改了 api 的 Dockerfile，想让 api 重新构建并后台启动，选哪条？",
      "options": [
        {
          "text": "只停所有服务",
          "code": "docker compose down"
        },
        {
          "text": "只看日志",
          "code": "docker compose logs api"
        },
        {
          "text": "重建 api 并后台启动",
          "code": "docker compose up -d --build api"
        },
        {
          "text": "只列镜像",
          "code": "docker images"
        }
      ],
      "answer": 2,
      "explain": "up -d --build api 会重建 api 镜像并在后台启动；down 只停服务，logs/images 不会应用新构建。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-2-08",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 重建并启动 · 变式 8",
      "prompt": "Compose 里改了 api 的 Dockerfile，想让 api 重新构建并后台启动，选哪条？",
      "options": [
        {
          "text": "只看日志",
          "code": "docker compose logs api"
        },
        {
          "text": "只列镜像",
          "code": "docker images"
        },
        {
          "text": "重建 api 并后台启动",
          "code": "docker compose up -d --build api"
        },
        {
          "text": "只停所有服务",
          "code": "docker compose down"
        }
      ],
      "answer": 2,
      "explain": "up -d --build api 会重建 api 镜像并在后台启动；down 只停服务，logs/images 不会应用新构建。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-2-09",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 重建并启动 · 变式 9",
      "prompt": "Compose 里改了 api 的 Dockerfile，想让 api 重新构建并后台启动，选哪条？",
      "options": [
        {
          "text": "只停所有服务",
          "code": "docker compose down"
        },
        {
          "text": "只看日志",
          "code": "docker compose logs api"
        },
        {
          "text": "重建 api 并后台启动",
          "code": "docker compose up -d --build api"
        },
        {
          "text": "只列镜像",
          "code": "docker images"
        }
      ],
      "answer": 2,
      "explain": "up -d --build api 会重建 api 镜像并在后台启动；down 只停服务，logs/images 不会应用新构建。"
    },
    {
      "id": "z146-fs-devops-command-devops-command-2-10",
      "subject": "devops",
      "type": "command",
      "points": 0.1,
      "title": "改完 Dockerfile 重建并启动 · 变式 10",
      "prompt": "Compose 里改了 api 的 Dockerfile，想让 api 重新构建并后台启动，选哪条？",
      "options": [
        {
          "text": "只列镜像",
          "code": "docker images"
        },
        {
          "text": "只看日志",
          "code": "docker compose logs api"
        },
        {
          "text": "重建 api 并后台启动",
          "code": "docker compose up -d --build api"
        },
        {
          "text": "只停所有服务",
          "code": "docker compose down"
        }
      ],
      "answer": 2,
      "explain": "up -d --build api 会重建 api 镜像并在后台启动；down 只停服务，logs/images 不会应用新构建。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-01",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 1",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        }
      ],
      "answer": 0,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-02",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 2",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        }
      ],
      "answer": 3,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-03",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 3",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        }
      ],
      "answer": 0,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-04",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 4",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        }
      ],
      "answer": 1,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-05",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 5",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        }
      ],
      "answer": 3,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-06",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 6",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        }
      ],
      "answer": 3,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-07",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 7",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        }
      ],
      "answer": 1,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-08",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 8",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        }
      ],
      "answer": 2,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-09",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 9",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        }
      ],
      "answer": 0,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-10",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 10",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        }
      ],
      "answer": 2,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-11",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 11",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        }
      ],
      "answer": 0,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-12",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 12",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        }
      ],
      "answer": 3,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-13",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 13",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        }
      ],
      "answer": 3,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-14",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 14",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        }
      ],
      "answer": 3,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-15",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 15",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        }
      ],
      "answer": 3,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-16",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 16",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        }
      ],
      "answer": 1,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-17",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 17",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        }
      ],
      "answer": 1,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-18",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 18",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        }
      ],
      "answer": 2,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-19",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 19",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        }
      ],
      "answer": 1,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-20",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 20",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        }
      ],
      "answer": 3,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-21",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 21",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        }
      ],
      "answer": 3,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-22",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 22",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        }
      ],
      "answer": 1,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-23",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 23",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        }
      ],
      "answer": 3,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-24",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 24",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        }
      ],
      "answer": 2,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-25",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 25",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        }
      ],
      "answer": 2,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-26",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 26",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        }
      ],
      "answer": 2,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-27",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 27",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        }
      ],
      "answer": 1,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-28",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 28",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        }
      ],
      "answer": 3,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-29",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 29",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        }
      ],
      "answer": 3,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-30",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "容器端口映射了，为什么还是拒绝连接？ · 变式 30",
      "prompt": "容器映射 -p 3000:3000，宿主机 curl 仍 connection refused。服务代码在容器里这样启动。选正确补丁。",
      "code": "app.listen(3000, '127.0.0.1', () => {\n  console.log('listening on 3000');\n});",
      "options": [
        {
          "text": "绑定所有网卡，而不是容器 loopback",
          "code": "app.listen(3000, '0.0.0.0', () => {"
        },
        {
          "text": "只在 Dockerfile 里加 EXPOSE 3000"
        },
        {
          "text": "继续绑定 localhost，只换端口",
          "code": "app.listen(80, 'localhost', () => {"
        },
        {
          "text": "把端口改成 80，继续绑定 127.0.0.1",
          "code": "app.listen(80, '127.0.0.1', () => {"
        }
      ],
      "answer": 0,
      "explain": "端口映射把流量送到容器网卡，但服务只监听 127.0.0.1 时，容器外访问不到。应绑定 0.0.0.0。EXPOSE 只是元数据，不改变监听地址；换端口或继续绑 loopback 都无效。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-01",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 1",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        }
      ],
      "answer": 1,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-02",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 2",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        }
      ],
      "answer": 1,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-03",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 3",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 1,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-04",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 4",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        }
      ],
      "answer": 3,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-05",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 5",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        }
      ],
      "answer": 2,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-06",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 6",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 2,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-07",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 7",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 0,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-08",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 8",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        }
      ],
      "answer": 3,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-09",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 9",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        }
      ],
      "answer": 3,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-10",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 10",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        }
      ],
      "answer": 3,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-11",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 11",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        }
      ],
      "answer": 2,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-12",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 12",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        }
      ],
      "answer": 1,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-13",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 13",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        }
      ],
      "answer": 0,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-14",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 14",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        }
      ],
      "answer": 2,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-15",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 15",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 1,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-16",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 16",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        }
      ],
      "answer": 3,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-17",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 17",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        }
      ],
      "answer": 2,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-18",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 18",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        }
      ],
      "answer": 3,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-19",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 19",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        }
      ],
      "answer": 1,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-20",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 20",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        }
      ],
      "answer": 0,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-21",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 21",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 2,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-22",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 22",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        }
      ],
      "answer": 3,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-23",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 23",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        }
      ],
      "answer": 3,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-24",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 24",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 0,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-25",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 25",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        }
      ],
      "answer": 3,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-26",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 26",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        }
      ],
      "answer": 3,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-27",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 27",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        }
      ],
      "answer": 1,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-28",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 28",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        }
      ],
      "answer": 1,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-29",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 29",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        }
      ],
      "answer": 3,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-devops-debug-devops-debug-2-30",
      "subject": "devops",
      "type": "debug",
      "points": 0.1,
      "title": "健康检查为什么一直 unhealthy？ · 变式 30",
      "prompt": "容器内应用监听 3000，健康检查却请求 3001，容器一直 unhealthy。选正确修复。",
      "code": "healthcheck:\n  test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3001/health\"]\n  interval: 10s",
      "options": [
        {
          "text": "给容器加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 healthcheck",
          "code": "# healthcheck: ..."
        },
        {
          "text": "把健康检查端口改成 3000",
          "code": "test: [\"CMD\", \"wget\", \"-qO-\", \"http://localhost:3000/health\"]"
        },
        {
          "text": "把 interval 改成 1s",
          "code": "interval: 1s"
        }
      ],
      "answer": 2,
      "explain": "健康检查请求的端口必须与应用监听一致，3001 没有服务所以一直失败；缩短间隔、删检查、无限重启都不能让它变健康。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-01",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "哪种写法最容易 SQL 注入？ · 变式 1",
      "prompt": "下面哪种查询写法最容易导致 SQL 注入？",
      "options": [
        {
          "text": "ORM 的对象条件：where({ email })"
        },
        {
          "text": "字符串拼接：WHERE email = ' + email + '"
        },
        {
          "text": "参数化查询：WHERE email = ?"
        },
        {
          "text": "存储过程 + 参数"
        }
      ],
      "answer": 1,
      "explain": "把外部输入直接拼进 SQL，用户输入会被当成 SQL 语法。参数化查询、ORM 条件对象、带参数的存储过程都能把数据和语法分开，是正确方向。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-02",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "哪种写法最容易 SQL 注入？ · 变式 2",
      "prompt": "下面哪种查询写法最容易导致 SQL 注入？",
      "options": [
        {
          "text": "ORM 的对象条件：where({ email })"
        },
        {
          "text": "参数化查询：WHERE email = ?"
        },
        {
          "text": "存储过程 + 参数"
        },
        {
          "text": "字符串拼接：WHERE email = ' + email + '"
        }
      ],
      "answer": 3,
      "explain": "把外部输入直接拼进 SQL，用户输入会被当成 SQL 语法。参数化查询、ORM 条件对象、带参数的存储过程都能把数据和语法分开，是正确方向。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-03",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "哪种写法最容易 SQL 注入？ · 变式 3",
      "prompt": "下面哪种查询写法最容易导致 SQL 注入？",
      "options": [
        {
          "text": "字符串拼接：WHERE email = ' + email + '"
        },
        {
          "text": "存储过程 + 参数"
        },
        {
          "text": "参数化查询：WHERE email = ?"
        },
        {
          "text": "ORM 的对象条件：where({ email })"
        }
      ],
      "answer": 0,
      "explain": "把外部输入直接拼进 SQL，用户输入会被当成 SQL 语法。参数化查询、ORM 条件对象、带参数的存储过程都能把数据和语法分开，是正确方向。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-04",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "哪种写法最容易 SQL 注入？ · 变式 4",
      "prompt": "下面哪种查询写法最容易导致 SQL 注入？",
      "options": [
        {
          "text": "参数化查询：WHERE email = ?"
        },
        {
          "text": "存储过程 + 参数"
        },
        {
          "text": "ORM 的对象条件：where({ email })"
        },
        {
          "text": "字符串拼接：WHERE email = ' + email + '"
        }
      ],
      "answer": 3,
      "explain": "把外部输入直接拼进 SQL，用户输入会被当成 SQL 语法。参数化查询、ORM 条件对象、带参数的存储过程都能把数据和语法分开，是正确方向。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-05",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "哪种写法最容易 SQL 注入？ · 变式 5",
      "prompt": "下面哪种查询写法最容易导致 SQL 注入？",
      "options": [
        {
          "text": "存储过程 + 参数"
        },
        {
          "text": "字符串拼接：WHERE email = ' + email + '"
        },
        {
          "text": "ORM 的对象条件：where({ email })"
        },
        {
          "text": "参数化查询：WHERE email = ?"
        }
      ],
      "answer": 1,
      "explain": "把外部输入直接拼进 SQL，用户输入会被当成 SQL 语法。参数化查询、ORM 条件对象、带参数的存储过程都能把数据和语法分开，是正确方向。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-06",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "哪种写法最容易 SQL 注入？ · 变式 6",
      "prompt": "下面哪种查询写法最容易导致 SQL 注入？",
      "options": [
        {
          "text": "ORM 的对象条件：where({ email })"
        },
        {
          "text": "参数化查询：WHERE email = ?"
        },
        {
          "text": "存储过程 + 参数"
        },
        {
          "text": "字符串拼接：WHERE email = ' + email + '"
        }
      ],
      "answer": 3,
      "explain": "把外部输入直接拼进 SQL，用户输入会被当成 SQL 语法。参数化查询、ORM 条件对象、带参数的存储过程都能把数据和语法分开，是正确方向。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-07",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "哪种写法最容易 SQL 注入？ · 变式 7",
      "prompt": "下面哪种查询写法最容易导致 SQL 注入？",
      "options": [
        {
          "text": "字符串拼接：WHERE email = ' + email + '"
        },
        {
          "text": "存储过程 + 参数"
        },
        {
          "text": "ORM 的对象条件：where({ email })"
        },
        {
          "text": "参数化查询：WHERE email = ?"
        }
      ],
      "answer": 0,
      "explain": "把外部输入直接拼进 SQL，用户输入会被当成 SQL 语法。参数化查询、ORM 条件对象、带参数的存储过程都能把数据和语法分开，是正确方向。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-08",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "哪种写法最容易 SQL 注入？ · 变式 8",
      "prompt": "下面哪种查询写法最容易导致 SQL 注入？",
      "options": [
        {
          "text": "存储过程 + 参数"
        },
        {
          "text": "字符串拼接：WHERE email = ' + email + '"
        },
        {
          "text": "ORM 的对象条件：where({ email })"
        },
        {
          "text": "参数化查询：WHERE email = ?"
        }
      ],
      "answer": 1,
      "explain": "把外部输入直接拼进 SQL，用户输入会被当成 SQL 语法。参数化查询、ORM 条件对象、带参数的存储过程都能把数据和语法分开，是正确方向。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-09",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "哪种写法最容易 SQL 注入？ · 变式 9",
      "prompt": "下面哪种查询写法最容易导致 SQL 注入？",
      "options": [
        {
          "text": "字符串拼接：WHERE email = ' + email + '"
        },
        {
          "text": "ORM 的对象条件：where({ email })"
        },
        {
          "text": "存储过程 + 参数"
        },
        {
          "text": "参数化查询：WHERE email = ?"
        }
      ],
      "answer": 0,
      "explain": "把外部输入直接拼进 SQL，用户输入会被当成 SQL 语法。参数化查询、ORM 条件对象、带参数的存储过程都能把数据和语法分开，是正确方向。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-10",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "哪种写法最容易 SQL 注入？ · 变式 10",
      "prompt": "下面哪种查询写法最容易导致 SQL 注入？",
      "options": [
        {
          "text": "参数化查询：WHERE email = ?"
        },
        {
          "text": "存储过程 + 参数"
        },
        {
          "text": "ORM 的对象条件：where({ email })"
        },
        {
          "text": "字符串拼接：WHERE email = ' + email + '"
        }
      ],
      "answer": 3,
      "explain": "把外部输入直接拼进 SQL，用户输入会被当成 SQL 语法。参数化查询、ORM 条件对象、带参数的存储过程都能把数据和语法分开，是正确方向。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-2-01",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免 SQL 注入？ · 变式 1",
      "prompt": "用户输入要拼进查询条件，最安全的写法是？",
      "options": [
        {
          "text": "参数化查询/预编译语句"
        },
        {
          "text": "字符串拼接用户输入"
        },
        {
          "text": "只在前端做转义"
        },
        {
          "text": "把 SQL 放到隐藏字段"
        }
      ],
      "answer": 0,
      "explain": "参数化查询把数据和 SQL 结构分离，是防注入的根本手段；前端转义可绕过，隐藏字段和后端拼接都不安全。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-2-02",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免 SQL 注入？ · 变式 2",
      "prompt": "用户输入要拼进查询条件，最安全的写法是？",
      "options": [
        {
          "text": "参数化查询/预编译语句"
        },
        {
          "text": "字符串拼接用户输入"
        },
        {
          "text": "只在前端做转义"
        },
        {
          "text": "把 SQL 放到隐藏字段"
        }
      ],
      "answer": 0,
      "explain": "参数化查询把数据和 SQL 结构分离，是防注入的根本手段；前端转义可绕过，隐藏字段和后端拼接都不安全。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-2-03",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免 SQL 注入？ · 变式 3",
      "prompt": "用户输入要拼进查询条件，最安全的写法是？",
      "options": [
        {
          "text": "把 SQL 放到隐藏字段"
        },
        {
          "text": "参数化查询/预编译语句"
        },
        {
          "text": "字符串拼接用户输入"
        },
        {
          "text": "只在前端做转义"
        }
      ],
      "answer": 1,
      "explain": "参数化查询把数据和 SQL 结构分离，是防注入的根本手段；前端转义可绕过，隐藏字段和后端拼接都不安全。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-2-04",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免 SQL 注入？ · 变式 4",
      "prompt": "用户输入要拼进查询条件，最安全的写法是？",
      "options": [
        {
          "text": "把 SQL 放到隐藏字段"
        },
        {
          "text": "只在前端做转义"
        },
        {
          "text": "字符串拼接用户输入"
        },
        {
          "text": "参数化查询/预编译语句"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把数据和 SQL 结构分离，是防注入的根本手段；前端转义可绕过，隐藏字段和后端拼接都不安全。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-2-05",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免 SQL 注入？ · 变式 5",
      "prompt": "用户输入要拼进查询条件，最安全的写法是？",
      "options": [
        {
          "text": "字符串拼接用户输入"
        },
        {
          "text": "把 SQL 放到隐藏字段"
        },
        {
          "text": "参数化查询/预编译语句"
        },
        {
          "text": "只在前端做转义"
        }
      ],
      "answer": 2,
      "explain": "参数化查询把数据和 SQL 结构分离，是防注入的根本手段；前端转义可绕过，隐藏字段和后端拼接都不安全。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-2-06",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免 SQL 注入？ · 变式 6",
      "prompt": "用户输入要拼进查询条件，最安全的写法是？",
      "options": [
        {
          "text": "把 SQL 放到隐藏字段"
        },
        {
          "text": "只在前端做转义"
        },
        {
          "text": "字符串拼接用户输入"
        },
        {
          "text": "参数化查询/预编译语句"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把数据和 SQL 结构分离，是防注入的根本手段；前端转义可绕过，隐藏字段和后端拼接都不安全。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-2-07",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免 SQL 注入？ · 变式 7",
      "prompt": "用户输入要拼进查询条件，最安全的写法是？",
      "options": [
        {
          "text": "参数化查询/预编译语句"
        },
        {
          "text": "把 SQL 放到隐藏字段"
        },
        {
          "text": "只在前端做转义"
        },
        {
          "text": "字符串拼接用户输入"
        }
      ],
      "answer": 0,
      "explain": "参数化查询把数据和 SQL 结构分离，是防注入的根本手段；前端转义可绕过，隐藏字段和后端拼接都不安全。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-2-08",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免 SQL 注入？ · 变式 8",
      "prompt": "用户输入要拼进查询条件，最安全的写法是？",
      "options": [
        {
          "text": "只在前端做转义"
        },
        {
          "text": "把 SQL 放到隐藏字段"
        },
        {
          "text": "参数化查询/预编译语句"
        },
        {
          "text": "字符串拼接用户输入"
        }
      ],
      "answer": 2,
      "explain": "参数化查询把数据和 SQL 结构分离，是防注入的根本手段；前端转义可绕过，隐藏字段和后端拼接都不安全。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-2-09",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免 SQL 注入？ · 变式 9",
      "prompt": "用户输入要拼进查询条件，最安全的写法是？",
      "options": [
        {
          "text": "把 SQL 放到隐藏字段"
        },
        {
          "text": "字符串拼接用户输入"
        },
        {
          "text": "参数化查询/预编译语句"
        },
        {
          "text": "只在前端做转义"
        }
      ],
      "answer": 2,
      "explain": "参数化查询把数据和 SQL 结构分离，是防注入的根本手段；前端转义可绕过，隐藏字段和后端拼接都不安全。"
    },
    {
      "id": "z146-fs-security-performance-choice-security-choice-2-10",
      "subject": "security-performance",
      "type": "choice",
      "points": 0.1,
      "title": "怎样避免 SQL 注入？ · 变式 10",
      "prompt": "用户输入要拼进查询条件，最安全的写法是？",
      "options": [
        {
          "text": "字符串拼接用户输入"
        },
        {
          "text": "只在前端做转义"
        },
        {
          "text": "把 SQL 放到隐藏字段"
        },
        {
          "text": "参数化查询/预编译语句"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把数据和 SQL 结构分离，是防注入的根本手段；前端转义可绕过，隐藏字段和后端拼接都不安全。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-01",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读排查硬编码密码 · 变式 1",
      "prompt": "接手一个仓库，想先排查是否有硬编码 password 字符串，同时排除 node_modules。哪条命令最合适？",
      "options": [
        {
          "text": "限定项目并排除 node_modules",
          "code": "rg -n \"password\" --glob \"!node_modules\""
        },
        {
          "text": "从根目录递归搜索",
          "code": "grep -R \"password\" /"
        },
        {
          "text": "给项目目录放开 777",
          "code": "chmod -R 777 ."
        },
        {
          "text": "强制推送覆盖远端",
          "code": "git push --force"
        }
      ],
      "answer": 0,
      "explain": "rg 默认递归且尊重忽略规则，--glob 排除依赖目录，-n 显示行号，整个过程只读；从根目录 grep 太吵，chmod 777 和 force push 都不是排查手段。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-02",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读排查硬编码密码 · 变式 2",
      "prompt": "接手一个仓库，想先排查是否有硬编码 password 字符串，同时排除 node_modules。哪条命令最合适？",
      "options": [
        {
          "text": "从根目录递归搜索",
          "code": "grep -R \"password\" /"
        },
        {
          "text": "给项目目录放开 777",
          "code": "chmod -R 777 ."
        },
        {
          "text": "限定项目并排除 node_modules",
          "code": "rg -n \"password\" --glob \"!node_modules\""
        },
        {
          "text": "强制推送覆盖远端",
          "code": "git push --force"
        }
      ],
      "answer": 2,
      "explain": "rg 默认递归且尊重忽略规则，--glob 排除依赖目录，-n 显示行号，整个过程只读；从根目录 grep 太吵，chmod 777 和 force push 都不是排查手段。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-03",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读排查硬编码密码 · 变式 3",
      "prompt": "接手一个仓库，想先排查是否有硬编码 password 字符串，同时排除 node_modules。哪条命令最合适？",
      "options": [
        {
          "text": "限定项目并排除 node_modules",
          "code": "rg -n \"password\" --glob \"!node_modules\""
        },
        {
          "text": "给项目目录放开 777",
          "code": "chmod -R 777 ."
        },
        {
          "text": "强制推送覆盖远端",
          "code": "git push --force"
        },
        {
          "text": "从根目录递归搜索",
          "code": "grep -R \"password\" /"
        }
      ],
      "answer": 0,
      "explain": "rg 默认递归且尊重忽略规则，--glob 排除依赖目录，-n 显示行号，整个过程只读；从根目录 grep 太吵，chmod 777 和 force push 都不是排查手段。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-04",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读排查硬编码密码 · 变式 4",
      "prompt": "接手一个仓库，想先排查是否有硬编码 password 字符串，同时排除 node_modules。哪条命令最合适？",
      "options": [
        {
          "text": "从根目录递归搜索",
          "code": "grep -R \"password\" /"
        },
        {
          "text": "给项目目录放开 777",
          "code": "chmod -R 777 ."
        },
        {
          "text": "限定项目并排除 node_modules",
          "code": "rg -n \"password\" --glob \"!node_modules\""
        },
        {
          "text": "强制推送覆盖远端",
          "code": "git push --force"
        }
      ],
      "answer": 2,
      "explain": "rg 默认递归且尊重忽略规则，--glob 排除依赖目录，-n 显示行号，整个过程只读；从根目录 grep 太吵，chmod 777 和 force push 都不是排查手段。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-05",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读排查硬编码密码 · 变式 5",
      "prompt": "接手一个仓库，想先排查是否有硬编码 password 字符串，同时排除 node_modules。哪条命令最合适？",
      "options": [
        {
          "text": "从根目录递归搜索",
          "code": "grep -R \"password\" /"
        },
        {
          "text": "限定项目并排除 node_modules",
          "code": "rg -n \"password\" --glob \"!node_modules\""
        },
        {
          "text": "强制推送覆盖远端",
          "code": "git push --force"
        },
        {
          "text": "给项目目录放开 777",
          "code": "chmod -R 777 ."
        }
      ],
      "answer": 1,
      "explain": "rg 默认递归且尊重忽略规则，--glob 排除依赖目录，-n 显示行号，整个过程只读；从根目录 grep 太吵，chmod 777 和 force push 都不是排查手段。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-06",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读排查硬编码密码 · 变式 6",
      "prompt": "接手一个仓库，想先排查是否有硬编码 password 字符串，同时排除 node_modules。哪条命令最合适？",
      "options": [
        {
          "text": "从根目录递归搜索",
          "code": "grep -R \"password\" /"
        },
        {
          "text": "强制推送覆盖远端",
          "code": "git push --force"
        },
        {
          "text": "给项目目录放开 777",
          "code": "chmod -R 777 ."
        },
        {
          "text": "限定项目并排除 node_modules",
          "code": "rg -n \"password\" --glob \"!node_modules\""
        }
      ],
      "answer": 3,
      "explain": "rg 默认递归且尊重忽略规则，--glob 排除依赖目录，-n 显示行号，整个过程只读；从根目录 grep 太吵，chmod 777 和 force push 都不是排查手段。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-07",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读排查硬编码密码 · 变式 7",
      "prompt": "接手一个仓库，想先排查是否有硬编码 password 字符串，同时排除 node_modules。哪条命令最合适？",
      "options": [
        {
          "text": "给项目目录放开 777",
          "code": "chmod -R 777 ."
        },
        {
          "text": "限定项目并排除 node_modules",
          "code": "rg -n \"password\" --glob \"!node_modules\""
        },
        {
          "text": "从根目录递归搜索",
          "code": "grep -R \"password\" /"
        },
        {
          "text": "强制推送覆盖远端",
          "code": "git push --force"
        }
      ],
      "answer": 1,
      "explain": "rg 默认递归且尊重忽略规则，--glob 排除依赖目录，-n 显示行号，整个过程只读；从根目录 grep 太吵，chmod 777 和 force push 都不是排查手段。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-08",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读排查硬编码密码 · 变式 8",
      "prompt": "接手一个仓库，想先排查是否有硬编码 password 字符串，同时排除 node_modules。哪条命令最合适？",
      "options": [
        {
          "text": "给项目目录放开 777",
          "code": "chmod -R 777 ."
        },
        {
          "text": "从根目录递归搜索",
          "code": "grep -R \"password\" /"
        },
        {
          "text": "限定项目并排除 node_modules",
          "code": "rg -n \"password\" --glob \"!node_modules\""
        },
        {
          "text": "强制推送覆盖远端",
          "code": "git push --force"
        }
      ],
      "answer": 2,
      "explain": "rg 默认递归且尊重忽略规则，--glob 排除依赖目录，-n 显示行号，整个过程只读；从根目录 grep 太吵，chmod 777 和 force push 都不是排查手段。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-09",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读排查硬编码密码 · 变式 9",
      "prompt": "接手一个仓库，想先排查是否有硬编码 password 字符串，同时排除 node_modules。哪条命令最合适？",
      "options": [
        {
          "text": "强制推送覆盖远端",
          "code": "git push --force"
        },
        {
          "text": "限定项目并排除 node_modules",
          "code": "rg -n \"password\" --glob \"!node_modules\""
        },
        {
          "text": "从根目录递归搜索",
          "code": "grep -R \"password\" /"
        },
        {
          "text": "给项目目录放开 777",
          "code": "chmod -R 777 ."
        }
      ],
      "answer": 1,
      "explain": "rg 默认递归且尊重忽略规则，--glob 排除依赖目录，-n 显示行号，整个过程只读；从根目录 grep 太吵，chmod 777 和 force push 都不是排查手段。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-10",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读排查硬编码密码 · 变式 10",
      "prompt": "接手一个仓库，想先排查是否有硬编码 password 字符串，同时排除 node_modules。哪条命令最合适？",
      "options": [
        {
          "text": "强制推送覆盖远端",
          "code": "git push --force"
        },
        {
          "text": "从根目录递归搜索",
          "code": "grep -R \"password\" /"
        },
        {
          "text": "给项目目录放开 777",
          "code": "chmod -R 777 ."
        },
        {
          "text": "限定项目并排除 node_modules",
          "code": "rg -n \"password\" --glob \"!node_modules\""
        }
      ],
      "answer": 3,
      "explain": "rg 默认递归且尊重忽略规则，--glob 排除依赖目录，-n 显示行号，整个过程只读；从根目录 grep 太吵，chmod 777 和 force push 都不是排查手段。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-2-01",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读搜索硬编码密钥 · 变式 1",
      "prompt": "想在仓库里只读查找可能的 API_KEY 硬编码，选哪条？",
      "options": [
        {
          "text": "搜索密钥关键字",
          "code": "git grep -n -E \"API_KEY|SECRET_KEY\""
        },
        {
          "text": "推送所有分支",
          "code": "git push --all"
        },
        {
          "text": "删除所有配置文件",
          "code": "rm -rf config"
        },
        {
          "text": "把仓库权限改成 777",
          "code": "chmod -R 777 ."
        }
      ],
      "answer": 0,
      "explain": "git grep 只读搜索已跟踪内容，适合排查硬编码；删除配置、改权限、推送都不能发现或修复泄露。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-2-02",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读搜索硬编码密钥 · 变式 2",
      "prompt": "想在仓库里只读查找可能的 API_KEY 硬编码，选哪条？",
      "options": [
        {
          "text": "把仓库权限改成 777",
          "code": "chmod -R 777 ."
        },
        {
          "text": "删除所有配置文件",
          "code": "rm -rf config"
        },
        {
          "text": "推送所有分支",
          "code": "git push --all"
        },
        {
          "text": "搜索密钥关键字",
          "code": "git grep -n -E \"API_KEY|SECRET_KEY\""
        }
      ],
      "answer": 3,
      "explain": "git grep 只读搜索已跟踪内容，适合排查硬编码；删除配置、改权限、推送都不能发现或修复泄露。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-2-03",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读搜索硬编码密钥 · 变式 3",
      "prompt": "想在仓库里只读查找可能的 API_KEY 硬编码，选哪条？",
      "options": [
        {
          "text": "搜索密钥关键字",
          "code": "git grep -n -E \"API_KEY|SECRET_KEY\""
        },
        {
          "text": "删除所有配置文件",
          "code": "rm -rf config"
        },
        {
          "text": "推送所有分支",
          "code": "git push --all"
        },
        {
          "text": "把仓库权限改成 777",
          "code": "chmod -R 777 ."
        }
      ],
      "answer": 0,
      "explain": "git grep 只读搜索已跟踪内容，适合排查硬编码；删除配置、改权限、推送都不能发现或修复泄露。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-2-04",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读搜索硬编码密钥 · 变式 4",
      "prompt": "想在仓库里只读查找可能的 API_KEY 硬编码，选哪条？",
      "options": [
        {
          "text": "搜索密钥关键字",
          "code": "git grep -n -E \"API_KEY|SECRET_KEY\""
        },
        {
          "text": "推送所有分支",
          "code": "git push --all"
        },
        {
          "text": "删除所有配置文件",
          "code": "rm -rf config"
        },
        {
          "text": "把仓库权限改成 777",
          "code": "chmod -R 777 ."
        }
      ],
      "answer": 0,
      "explain": "git grep 只读搜索已跟踪内容，适合排查硬编码；删除配置、改权限、推送都不能发现或修复泄露。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-2-05",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读搜索硬编码密钥 · 变式 5",
      "prompt": "想在仓库里只读查找可能的 API_KEY 硬编码，选哪条？",
      "options": [
        {
          "text": "搜索密钥关键字",
          "code": "git grep -n -E \"API_KEY|SECRET_KEY\""
        },
        {
          "text": "把仓库权限改成 777",
          "code": "chmod -R 777 ."
        },
        {
          "text": "删除所有配置文件",
          "code": "rm -rf config"
        },
        {
          "text": "推送所有分支",
          "code": "git push --all"
        }
      ],
      "answer": 0,
      "explain": "git grep 只读搜索已跟踪内容，适合排查硬编码；删除配置、改权限、推送都不能发现或修复泄露。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-2-06",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读搜索硬编码密钥 · 变式 6",
      "prompt": "想在仓库里只读查找可能的 API_KEY 硬编码，选哪条？",
      "options": [
        {
          "text": "把仓库权限改成 777",
          "code": "chmod -R 777 ."
        },
        {
          "text": "搜索密钥关键字",
          "code": "git grep -n -E \"API_KEY|SECRET_KEY\""
        },
        {
          "text": "推送所有分支",
          "code": "git push --all"
        },
        {
          "text": "删除所有配置文件",
          "code": "rm -rf config"
        }
      ],
      "answer": 1,
      "explain": "git grep 只读搜索已跟踪内容，适合排查硬编码；删除配置、改权限、推送都不能发现或修复泄露。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-2-07",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读搜索硬编码密钥 · 变式 7",
      "prompt": "想在仓库里只读查找可能的 API_KEY 硬编码，选哪条？",
      "options": [
        {
          "text": "删除所有配置文件",
          "code": "rm -rf config"
        },
        {
          "text": "把仓库权限改成 777",
          "code": "chmod -R 777 ."
        },
        {
          "text": "搜索密钥关键字",
          "code": "git grep -n -E \"API_KEY|SECRET_KEY\""
        },
        {
          "text": "推送所有分支",
          "code": "git push --all"
        }
      ],
      "answer": 2,
      "explain": "git grep 只读搜索已跟踪内容，适合排查硬编码；删除配置、改权限、推送都不能发现或修复泄露。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-2-08",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读搜索硬编码密钥 · 变式 8",
      "prompt": "想在仓库里只读查找可能的 API_KEY 硬编码，选哪条？",
      "options": [
        {
          "text": "搜索密钥关键字",
          "code": "git grep -n -E \"API_KEY|SECRET_KEY\""
        },
        {
          "text": "推送所有分支",
          "code": "git push --all"
        },
        {
          "text": "删除所有配置文件",
          "code": "rm -rf config"
        },
        {
          "text": "把仓库权限改成 777",
          "code": "chmod -R 777 ."
        }
      ],
      "answer": 0,
      "explain": "git grep 只读搜索已跟踪内容，适合排查硬编码；删除配置、改权限、推送都不能发现或修复泄露。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-2-09",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读搜索硬编码密钥 · 变式 9",
      "prompt": "想在仓库里只读查找可能的 API_KEY 硬编码，选哪条？",
      "options": [
        {
          "text": "推送所有分支",
          "code": "git push --all"
        },
        {
          "text": "搜索密钥关键字",
          "code": "git grep -n -E \"API_KEY|SECRET_KEY\""
        },
        {
          "text": "删除所有配置文件",
          "code": "rm -rf config"
        },
        {
          "text": "把仓库权限改成 777",
          "code": "chmod -R 777 ."
        }
      ],
      "answer": 1,
      "explain": "git grep 只读搜索已跟踪内容，适合排查硬编码；删除配置、改权限、推送都不能发现或修复泄露。"
    },
    {
      "id": "z146-fs-security-performance-command-security-performance-command-2-10",
      "subject": "security-performance",
      "type": "command",
      "points": 0.1,
      "title": "只读搜索硬编码密钥 · 变式 10",
      "prompt": "想在仓库里只读查找可能的 API_KEY 硬编码，选哪条？",
      "options": [
        {
          "text": "搜索密钥关键字",
          "code": "git grep -n -E \"API_KEY|SECRET_KEY\""
        },
        {
          "text": "把仓库权限改成 777",
          "code": "chmod -R 777 ."
        },
        {
          "text": "删除所有配置文件",
          "code": "rm -rf config"
        },
        {
          "text": "推送所有分支",
          "code": "git push --all"
        }
      ],
      "answer": 0,
      "explain": "git grep 只读搜索已跟踪内容，适合排查硬编码；删除配置、改权限、推送都不能发现或修复泄露。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-01",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 1",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        }
      ],
      "answer": 1,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-02",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 2",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        }
      ],
      "answer": 1,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-03",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 3",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        }
      ],
      "answer": 1,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-04",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 4",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-05",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 5",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        }
      ],
      "answer": 2,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-06",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 6",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        }
      ],
      "answer": 2,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-07",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 7",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        }
      ],
      "answer": 0,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-08",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 8",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-09",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 9",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-10",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 10",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-11",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 11",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        }
      ],
      "answer": 2,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-12",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 12",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        }
      ],
      "answer": 1,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-13",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 13",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        }
      ],
      "answer": 0,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-14",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 14",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        }
      ],
      "answer": 2,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-15",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 15",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        }
      ],
      "answer": 1,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-16",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 16",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-17",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 17",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        }
      ],
      "answer": 2,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-18",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 18",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-19",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 19",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        }
      ],
      "answer": 1,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-20",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 20",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        }
      ],
      "answer": 0,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-21",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 21",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        }
      ],
      "answer": 2,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-22",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 22",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-23",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 23",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-24",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 24",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        }
      ],
      "answer": 0,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-25",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 25",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-26",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 26",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-27",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 27",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        }
      ],
      "answer": 1,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-28",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 28",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        }
      ],
      "answer": 1,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-29",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 29",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        }
      ],
      "answer": 3,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-30",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录查询怎么修？ · 变式 30",
      "prompt": "这是用户登录查询，email 直接来自请求参数。选最安全的修复。",
      "code": "const sql = \"SELECT * FROM users WHERE email = '\" + email + \"'\";\ndb.query(sql);",
      "options": [
        {
          "text": "把字段改成 SELECT *，少写条件"
        },
        {
          "text": "先做 URL 编码再拼接",
          "code": "const safe = encodeURIComponent(email);"
        },
        {
          "text": "改成参数化查询，让驱动处理转义",
          "code": "db.query('SELECT * FROM users WHERE email = ?', [email]);"
        },
        {
          "text": "手动删掉引号再拼接",
          "code": "const safe = email.replace(/['\"]/g, '');\ndb.query(sql);"
        }
      ],
      "answer": 2,
      "explain": "参数化查询把 SQL 结构和用户输入分开，驱动会安全处理参数。手写过滤引号、URL 编码都不是 SQL 上下文的安全转义；SELECT * 只会扩大泄露面。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-01",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 1",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        }
      ],
      "answer": 1,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-02",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 2",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        }
      ],
      "answer": 3,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-03",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 3",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        }
      ],
      "answer": 3,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-04",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 4",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        }
      ],
      "answer": 3,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-05",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 5",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        }
      ],
      "answer": 3,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-06",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 6",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        }
      ],
      "answer": 1,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-07",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 7",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        }
      ],
      "answer": 2,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-08",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 8",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        }
      ],
      "answer": 2,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-09",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 9",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        }
      ],
      "answer": 2,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-10",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 10",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        }
      ],
      "answer": 2,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-11",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 11",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        }
      ],
      "answer": 2,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-12",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 12",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        }
      ],
      "answer": 2,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-13",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 13",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        }
      ],
      "answer": 2,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-14",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 14",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        }
      ],
      "answer": 0,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-15",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 15",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        }
      ],
      "answer": 1,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-16",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 16",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        }
      ],
      "answer": 2,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-17",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 17",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        }
      ],
      "answer": 0,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-18",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 18",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        }
      ],
      "answer": 3,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-19",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 19",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        }
      ],
      "answer": 1,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-20",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 20",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        }
      ],
      "answer": 1,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-21",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 21",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        }
      ],
      "answer": 3,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-22",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 22",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        }
      ],
      "answer": 1,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-23",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 23",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        }
      ],
      "answer": 0,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-24",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 24",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        }
      ],
      "answer": 1,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-25",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 25",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        }
      ],
      "answer": 1,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-26",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 26",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        }
      ],
      "answer": 1,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-27",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 27",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        }
      ],
      "answer": 1,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-28",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 28",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        }
      ],
      "answer": 2,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-29",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 29",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        },
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        }
      ],
      "answer": 3,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-security-performance-debug-security-debug-2-30",
      "subject": "security-performance",
      "type": "debug",
      "points": 0.1,
      "title": "登录接口为什么能被无限爆破？ · 变式 30",
      "prompt": "登录接口没有频率限制，攻击者可无限尝试密码。选正确的防护补丁。",
      "code": "app.post(\"/login\", async (req, res) => {\n  const user = await verify(req.body.email, req.body.password);\n  res.json({ token: sign(user) });\n});",
      "options": [
        {
          "text": "把错误信息改成 200",
          "code": "res.status(200).json({ ok: false })"
        },
        {
          "text": "按 IP/账号加限流与失败退避",
          "code": "app.use(\"/login\", rateLimit({ windowMs: 60000, max: 5 }));"
        },
        {
          "text": "把密码长度限制为 4 位",
          "code": "if (password.length > 4) reject()"
        },
        {
          "text": "把 token 有效期改成 10 年",
          "code": "expiresIn: \"10y\""
        }
      ],
      "answer": 1,
      "explain": "限流和失败退避能显著降低在线爆破速度，配合账号锁定/验证码更稳；缩短密码、伪装 200、延长 token 都会削弱安全。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-01",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么证据才算“能交付”？ · 变式 1",
      "prompt": "项目上线验收时，哪组证据最能证明“真的能交付”？",
      "options": [
        {
          "text": "代码总行数统计"
        },
        {
          "text": "可复现的启动命令、测试结果、线上地址和 README"
        },
        {
          "text": "几张截图 + 口头说完成了"
        },
        {
          "text": "设计稿数量"
        }
      ],
      "answer": 1,
      "explain": "交付要看可复现、可验证、可接手：别人能按 README 启动，测试能跑，线上地址能访问，关键行为有证据。截图、行数、设计稿数量都不能单独证明系统能运行。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-02",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么证据才算“能交付”？ · 变式 2",
      "prompt": "项目上线验收时，哪组证据最能证明“真的能交付”？",
      "options": [
        {
          "text": "代码总行数统计"
        },
        {
          "text": "几张截图 + 口头说完成了"
        },
        {
          "text": "设计稿数量"
        },
        {
          "text": "可复现的启动命令、测试结果、线上地址和 README"
        }
      ],
      "answer": 3,
      "explain": "交付要看可复现、可验证、可接手：别人能按 README 启动，测试能跑，线上地址能访问，关键行为有证据。截图、行数、设计稿数量都不能单独证明系统能运行。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-03",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么证据才算“能交付”？ · 变式 3",
      "prompt": "项目上线验收时，哪组证据最能证明“真的能交付”？",
      "options": [
        {
          "text": "可复现的启动命令、测试结果、线上地址和 README"
        },
        {
          "text": "设计稿数量"
        },
        {
          "text": "几张截图 + 口头说完成了"
        },
        {
          "text": "代码总行数统计"
        }
      ],
      "answer": 0,
      "explain": "交付要看可复现、可验证、可接手：别人能按 README 启动，测试能跑，线上地址能访问，关键行为有证据。截图、行数、设计稿数量都不能单独证明系统能运行。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-04",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么证据才算“能交付”？ · 变式 4",
      "prompt": "项目上线验收时，哪组证据最能证明“真的能交付”？",
      "options": [
        {
          "text": "几张截图 + 口头说完成了"
        },
        {
          "text": "设计稿数量"
        },
        {
          "text": "代码总行数统计"
        },
        {
          "text": "可复现的启动命令、测试结果、线上地址和 README"
        }
      ],
      "answer": 3,
      "explain": "交付要看可复现、可验证、可接手：别人能按 README 启动，测试能跑，线上地址能访问，关键行为有证据。截图、行数、设计稿数量都不能单独证明系统能运行。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-05",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么证据才算“能交付”？ · 变式 5",
      "prompt": "项目上线验收时，哪组证据最能证明“真的能交付”？",
      "options": [
        {
          "text": "设计稿数量"
        },
        {
          "text": "可复现的启动命令、测试结果、线上地址和 README"
        },
        {
          "text": "代码总行数统计"
        },
        {
          "text": "几张截图 + 口头说完成了"
        }
      ],
      "answer": 1,
      "explain": "交付要看可复现、可验证、可接手：别人能按 README 启动，测试能跑，线上地址能访问，关键行为有证据。截图、行数、设计稿数量都不能单独证明系统能运行。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-06",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么证据才算“能交付”？ · 变式 6",
      "prompt": "项目上线验收时，哪组证据最能证明“真的能交付”？",
      "options": [
        {
          "text": "代码总行数统计"
        },
        {
          "text": "几张截图 + 口头说完成了"
        },
        {
          "text": "设计稿数量"
        },
        {
          "text": "可复现的启动命令、测试结果、线上地址和 README"
        }
      ],
      "answer": 3,
      "explain": "交付要看可复现、可验证、可接手：别人能按 README 启动，测试能跑，线上地址能访问，关键行为有证据。截图、行数、设计稿数量都不能单独证明系统能运行。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-07",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么证据才算“能交付”？ · 变式 7",
      "prompt": "项目上线验收时，哪组证据最能证明“真的能交付”？",
      "options": [
        {
          "text": "可复现的启动命令、测试结果、线上地址和 README"
        },
        {
          "text": "设计稿数量"
        },
        {
          "text": "代码总行数统计"
        },
        {
          "text": "几张截图 + 口头说完成了"
        }
      ],
      "answer": 0,
      "explain": "交付要看可复现、可验证、可接手：别人能按 README 启动，测试能跑，线上地址能访问，关键行为有证据。截图、行数、设计稿数量都不能单独证明系统能运行。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-08",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么证据才算“能交付”？ · 变式 8",
      "prompt": "项目上线验收时，哪组证据最能证明“真的能交付”？",
      "options": [
        {
          "text": "设计稿数量"
        },
        {
          "text": "可复现的启动命令、测试结果、线上地址和 README"
        },
        {
          "text": "代码总行数统计"
        },
        {
          "text": "几张截图 + 口头说完成了"
        }
      ],
      "answer": 1,
      "explain": "交付要看可复现、可验证、可接手：别人能按 README 启动，测试能跑，线上地址能访问，关键行为有证据。截图、行数、设计稿数量都不能单独证明系统能运行。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-09",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么证据才算“能交付”？ · 变式 9",
      "prompt": "项目上线验收时，哪组证据最能证明“真的能交付”？",
      "options": [
        {
          "text": "可复现的启动命令、测试结果、线上地址和 README"
        },
        {
          "text": "代码总行数统计"
        },
        {
          "text": "设计稿数量"
        },
        {
          "text": "几张截图 + 口头说完成了"
        }
      ],
      "answer": 0,
      "explain": "交付要看可复现、可验证、可接手：别人能按 README 启动，测试能跑，线上地址能访问，关键行为有证据。截图、行数、设计稿数量都不能单独证明系统能运行。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-10",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么证据才算“能交付”？ · 变式 10",
      "prompt": "项目上线验收时，哪组证据最能证明“真的能交付”？",
      "options": [
        {
          "text": "几张截图 + 口头说完成了"
        },
        {
          "text": "设计稿数量"
        },
        {
          "text": "代码总行数统计"
        },
        {
          "text": "可复现的启动命令、测试结果、线上地址和 README"
        }
      ],
      "answer": 3,
      "explain": "交付要看可复现、可验证、可接手：别人能按 README 启动，测试能跑，线上地址能访问，关键行为有证据。截图、行数、设计稿数量都不能单独证明系统能运行。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-2-01",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么才算“可交付”？ · 变式 1",
      "prompt": "毕业项目要交给别人验收，哪组证据最完整？",
      "options": [
        {
          "text": "可复现启动步骤 + 自动化测试 + 健康检查 + 关键日志"
        },
        {
          "text": "截图 + 口头说“我本地能跑”"
        },
        {
          "text": "只有一份 PPT"
        },
        {
          "text": "源代码压缩包，没有 README"
        }
      ],
      "answer": 0,
      "explain": "可交付要让别人能复现、验证和排障：启动步骤、测试、健康检查、日志和已知限制缺一不可；截图、PPT、无文档压缩包都不够。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-2-02",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么才算“可交付”？ · 变式 2",
      "prompt": "毕业项目要交给别人验收，哪组证据最完整？",
      "options": [
        {
          "text": "可复现启动步骤 + 自动化测试 + 健康检查 + 关键日志"
        },
        {
          "text": "截图 + 口头说“我本地能跑”"
        },
        {
          "text": "只有一份 PPT"
        },
        {
          "text": "源代码压缩包，没有 README"
        }
      ],
      "answer": 0,
      "explain": "可交付要让别人能复现、验证和排障：启动步骤、测试、健康检查、日志和已知限制缺一不可；截图、PPT、无文档压缩包都不够。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-2-03",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么才算“可交付”？ · 变式 3",
      "prompt": "毕业项目要交给别人验收，哪组证据最完整？",
      "options": [
        {
          "text": "源代码压缩包，没有 README"
        },
        {
          "text": "可复现启动步骤 + 自动化测试 + 健康检查 + 关键日志"
        },
        {
          "text": "截图 + 口头说“我本地能跑”"
        },
        {
          "text": "只有一份 PPT"
        }
      ],
      "answer": 1,
      "explain": "可交付要让别人能复现、验证和排障：启动步骤、测试、健康检查、日志和已知限制缺一不可；截图、PPT、无文档压缩包都不够。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-2-04",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么才算“可交付”？ · 变式 4",
      "prompt": "毕业项目要交给别人验收，哪组证据最完整？",
      "options": [
        {
          "text": "源代码压缩包，没有 README"
        },
        {
          "text": "只有一份 PPT"
        },
        {
          "text": "截图 + 口头说“我本地能跑”"
        },
        {
          "text": "可复现启动步骤 + 自动化测试 + 健康检查 + 关键日志"
        }
      ],
      "answer": 3,
      "explain": "可交付要让别人能复现、验证和排障：启动步骤、测试、健康检查、日志和已知限制缺一不可；截图、PPT、无文档压缩包都不够。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-2-05",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么才算“可交付”？ · 变式 5",
      "prompt": "毕业项目要交给别人验收，哪组证据最完整？",
      "options": [
        {
          "text": "截图 + 口头说“我本地能跑”"
        },
        {
          "text": "源代码压缩包，没有 README"
        },
        {
          "text": "可复现启动步骤 + 自动化测试 + 健康检查 + 关键日志"
        },
        {
          "text": "只有一份 PPT"
        }
      ],
      "answer": 2,
      "explain": "可交付要让别人能复现、验证和排障：启动步骤、测试、健康检查、日志和已知限制缺一不可；截图、PPT、无文档压缩包都不够。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-2-06",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么才算“可交付”？ · 变式 6",
      "prompt": "毕业项目要交给别人验收，哪组证据最完整？",
      "options": [
        {
          "text": "源代码压缩包，没有 README"
        },
        {
          "text": "只有一份 PPT"
        },
        {
          "text": "截图 + 口头说“我本地能跑”"
        },
        {
          "text": "可复现启动步骤 + 自动化测试 + 健康检查 + 关键日志"
        }
      ],
      "answer": 3,
      "explain": "可交付要让别人能复现、验证和排障：启动步骤、测试、健康检查、日志和已知限制缺一不可；截图、PPT、无文档压缩包都不够。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-2-07",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么才算“可交付”？ · 变式 7",
      "prompt": "毕业项目要交给别人验收，哪组证据最完整？",
      "options": [
        {
          "text": "可复现启动步骤 + 自动化测试 + 健康检查 + 关键日志"
        },
        {
          "text": "源代码压缩包，没有 README"
        },
        {
          "text": "只有一份 PPT"
        },
        {
          "text": "截图 + 口头说“我本地能跑”"
        }
      ],
      "answer": 0,
      "explain": "可交付要让别人能复现、验证和排障：启动步骤、测试、健康检查、日志和已知限制缺一不可；截图、PPT、无文档压缩包都不够。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-2-08",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么才算“可交付”？ · 变式 8",
      "prompt": "毕业项目要交给别人验收，哪组证据最完整？",
      "options": [
        {
          "text": "只有一份 PPT"
        },
        {
          "text": "源代码压缩包，没有 README"
        },
        {
          "text": "可复现启动步骤 + 自动化测试 + 健康检查 + 关键日志"
        },
        {
          "text": "截图 + 口头说“我本地能跑”"
        }
      ],
      "answer": 2,
      "explain": "可交付要让别人能复现、验证和排障：启动步骤、测试、健康检查、日志和已知限制缺一不可；截图、PPT、无文档压缩包都不够。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-2-09",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么才算“可交付”？ · 变式 9",
      "prompt": "毕业项目要交给别人验收，哪组证据最完整？",
      "options": [
        {
          "text": "源代码压缩包，没有 README"
        },
        {
          "text": "截图 + 口头说“我本地能跑”"
        },
        {
          "text": "可复现启动步骤 + 自动化测试 + 健康检查 + 关键日志"
        },
        {
          "text": "只有一份 PPT"
        }
      ],
      "answer": 2,
      "explain": "可交付要让别人能复现、验证和排障：启动步骤、测试、健康检查、日志和已知限制缺一不可；截图、PPT、无文档压缩包都不够。"
    },
    {
      "id": "z146-fs-capstone-choice-capstone-choice-2-10",
      "subject": "capstone",
      "type": "choice",
      "points": 0.1,
      "title": "什么才算“可交付”？ · 变式 10",
      "prompt": "毕业项目要交给别人验收，哪组证据最完整？",
      "options": [
        {
          "text": "截图 + 口头说“我本地能跑”"
        },
        {
          "text": "只有一份 PPT"
        },
        {
          "text": "源代码压缩包，没有 README"
        },
        {
          "text": "可复现启动步骤 + 自动化测试 + 健康检查 + 关键日志"
        }
      ],
      "answer": 3,
      "explain": "可交付要让别人能复现、验证和排障：启动步骤、测试、健康检查、日志和已知限制缺一不可；截图、PPT、无文档压缩包都不够。"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-01",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "先验证服务健康接口 · 变式 1",
      "prompt": "Compose 栈已启动，网关在 8080。想用一条命令确认 /health 返回 2xx，且失败时命令以非 0 退出，选哪条？",
      "options": [
        {
          "text": "只发 HEAD 到根路径",
          "code": "curl -I http://localhost:8080/"
        },
        {
          "text": "失败即报错并请求健康接口",
          "code": "curl -f http://localhost:8080/health"
        },
        {
          "text": "只看容器列表",
          "code": "docker compose ps"
        },
        {
          "text": "停掉整个栈",
          "code": "docker compose down"
        }
      ],
      "answer": 1,
      "explain": "curl -f 遇到 HTTP 4xx/5xx 会返回非 0 退出码，正好适合脚本健康检查；根路径 HEAD 不代表 /health，down 会停服务，ps 只能看容器状态，不能验证应用是否真的健康。",
      "code": "$ curl http://localhost:8080/health\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-02",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "先验证服务健康接口 · 变式 2",
      "prompt": "Compose 栈已启动，网关在 8080。想用一条命令确认 /health 返回 2xx，且失败时命令以非 0 退出，选哪条？",
      "options": [
        {
          "text": "只看容器列表",
          "code": "docker compose ps"
        },
        {
          "text": "停掉整个栈",
          "code": "docker compose down"
        },
        {
          "text": "只发 HEAD 到根路径",
          "code": "curl -I http://localhost:8080/"
        },
        {
          "text": "失败即报错并请求健康接口",
          "code": "curl -f http://localhost:8080/health"
        }
      ],
      "answer": 3,
      "explain": "curl -f 遇到 HTTP 4xx/5xx 会返回非 0 退出码，正好适合脚本健康检查；根路径 HEAD 不代表 /health，down 会停服务，ps 只能看容器状态，不能验证应用是否真的健康。",
      "code": "$ curl http://localhost:8080/health\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-03",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "先验证服务健康接口 · 变式 3",
      "prompt": "Compose 栈已启动，网关在 8080。想用一条命令确认 /health 返回 2xx，且失败时命令以非 0 退出，选哪条？",
      "options": [
        {
          "text": "只发 HEAD 到根路径",
          "code": "curl -I http://localhost:8080/"
        },
        {
          "text": "只看容器列表",
          "code": "docker compose ps"
        },
        {
          "text": "停掉整个栈",
          "code": "docker compose down"
        },
        {
          "text": "失败即报错并请求健康接口",
          "code": "curl -f http://localhost:8080/health"
        }
      ],
      "answer": 3,
      "explain": "curl -f 遇到 HTTP 4xx/5xx 会返回非 0 退出码，正好适合脚本健康检查；根路径 HEAD 不代表 /health，down 会停服务，ps 只能看容器状态，不能验证应用是否真的健康。",
      "code": "$ curl http://localhost:8080/health\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-04",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "先验证服务健康接口 · 变式 4",
      "prompt": "Compose 栈已启动，网关在 8080。想用一条命令确认 /health 返回 2xx，且失败时命令以非 0 退出，选哪条？",
      "options": [
        {
          "text": "只发 HEAD 到根路径",
          "code": "curl -I http://localhost:8080/"
        },
        {
          "text": "停掉整个栈",
          "code": "docker compose down"
        },
        {
          "text": "只看容器列表",
          "code": "docker compose ps"
        },
        {
          "text": "失败即报错并请求健康接口",
          "code": "curl -f http://localhost:8080/health"
        }
      ],
      "answer": 3,
      "explain": "curl -f 遇到 HTTP 4xx/5xx 会返回非 0 退出码，正好适合脚本健康检查；根路径 HEAD 不代表 /health，down 会停服务，ps 只能看容器状态，不能验证应用是否真的健康。",
      "code": "$ curl http://localhost:8080/health\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-05",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "先验证服务健康接口 · 变式 5",
      "prompt": "Compose 栈已启动，网关在 8080。想用一条命令确认 /health 返回 2xx，且失败时命令以非 0 退出，选哪条？",
      "options": [
        {
          "text": "只发 HEAD 到根路径",
          "code": "curl -I http://localhost:8080/"
        },
        {
          "text": "只看容器列表",
          "code": "docker compose ps"
        },
        {
          "text": "停掉整个栈",
          "code": "docker compose down"
        },
        {
          "text": "失败即报错并请求健康接口",
          "code": "curl -f http://localhost:8080/health"
        }
      ],
      "answer": 3,
      "explain": "curl -f 遇到 HTTP 4xx/5xx 会返回非 0 退出码，正好适合脚本健康检查；根路径 HEAD 不代表 /health，down 会停服务，ps 只能看容器状态，不能验证应用是否真的健康。",
      "code": "$ curl http://localhost:8080/health\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-06",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "先验证服务健康接口 · 变式 6",
      "prompt": "Compose 栈已启动，网关在 8080。想用一条命令确认 /health 返回 2xx，且失败时命令以非 0 退出，选哪条？",
      "options": [
        {
          "text": "只看容器列表",
          "code": "docker compose ps"
        },
        {
          "text": "失败即报错并请求健康接口",
          "code": "curl -f http://localhost:8080/health"
        },
        {
          "text": "停掉整个栈",
          "code": "docker compose down"
        },
        {
          "text": "只发 HEAD 到根路径",
          "code": "curl -I http://localhost:8080/"
        }
      ],
      "answer": 1,
      "explain": "curl -f 遇到 HTTP 4xx/5xx 会返回非 0 退出码，正好适合脚本健康检查；根路径 HEAD 不代表 /health，down 会停服务，ps 只能看容器状态，不能验证应用是否真的健康。",
      "code": "$ curl http://localhost:8080/health\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-07",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "先验证服务健康接口 · 变式 7",
      "prompt": "Compose 栈已启动，网关在 8080。想用一条命令确认 /health 返回 2xx，且失败时命令以非 0 退出，选哪条？",
      "options": [
        {
          "text": "只发 HEAD 到根路径",
          "code": "curl -I http://localhost:8080/"
        },
        {
          "text": "停掉整个栈",
          "code": "docker compose down"
        },
        {
          "text": "失败即报错并请求健康接口",
          "code": "curl -f http://localhost:8080/health"
        },
        {
          "text": "只看容器列表",
          "code": "docker compose ps"
        }
      ],
      "answer": 2,
      "explain": "curl -f 遇到 HTTP 4xx/5xx 会返回非 0 退出码，正好适合脚本健康检查；根路径 HEAD 不代表 /health，down 会停服务，ps 只能看容器状态，不能验证应用是否真的健康。",
      "code": "$ curl http://localhost:8080/health\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-08",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "先验证服务健康接口 · 变式 8",
      "prompt": "Compose 栈已启动，网关在 8080。想用一条命令确认 /health 返回 2xx，且失败时命令以非 0 退出，选哪条？",
      "options": [
        {
          "text": "停掉整个栈",
          "code": "docker compose down"
        },
        {
          "text": "只看容器列表",
          "code": "docker compose ps"
        },
        {
          "text": "失败即报错并请求健康接口",
          "code": "curl -f http://localhost:8080/health"
        },
        {
          "text": "只发 HEAD 到根路径",
          "code": "curl -I http://localhost:8080/"
        }
      ],
      "answer": 2,
      "explain": "curl -f 遇到 HTTP 4xx/5xx 会返回非 0 退出码，正好适合脚本健康检查；根路径 HEAD 不代表 /health，down 会停服务，ps 只能看容器状态，不能验证应用是否真的健康。",
      "code": "$ curl http://localhost:8080/health\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-09",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "先验证服务健康接口 · 变式 9",
      "prompt": "Compose 栈已启动，网关在 8080。想用一条命令确认 /health 返回 2xx，且失败时命令以非 0 退出，选哪条？",
      "options": [
        {
          "text": "只发 HEAD 到根路径",
          "code": "curl -I http://localhost:8080/"
        },
        {
          "text": "停掉整个栈",
          "code": "docker compose down"
        },
        {
          "text": "失败即报错并请求健康接口",
          "code": "curl -f http://localhost:8080/health"
        },
        {
          "text": "只看容器列表",
          "code": "docker compose ps"
        }
      ],
      "answer": 2,
      "explain": "curl -f 遇到 HTTP 4xx/5xx 会返回非 0 退出码，正好适合脚本健康检查；根路径 HEAD 不代表 /health，down 会停服务，ps 只能看容器状态，不能验证应用是否真的健康。",
      "code": "$ curl http://localhost:8080/health\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-10",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "先验证服务健康接口 · 变式 10",
      "prompt": "Compose 栈已启动，网关在 8080。想用一条命令确认 /health 返回 2xx，且失败时命令以非 0 退出，选哪条？",
      "options": [
        {
          "text": "只看容器列表",
          "code": "docker compose ps"
        },
        {
          "text": "停掉整个栈",
          "code": "docker compose down"
        },
        {
          "text": "失败即报错并请求健康接口",
          "code": "curl -f http://localhost:8080/health"
        },
        {
          "text": "只发 HEAD 到根路径",
          "code": "curl -I http://localhost:8080/"
        }
      ],
      "answer": 2,
      "explain": "curl -f 遇到 HTTP 4xx/5xx 会返回非 0 退出码，正好适合脚本健康检查；根路径 HEAD 不代表 /health，down 会停服务，ps 只能看容器状态，不能验证应用是否真的健康。",
      "code": "$ curl http://localhost:8080/health\ncurl: (7) Failed to connect to localhost port 8080"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-2-01",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "只看 API 最近 100 行日志 · 变式 1",
      "prompt": "Compose 栈里只要看 api 服务最近 100 行日志，选哪条？",
      "options": [
        {
          "text": "跟踪 api 最近 100 行",
          "code": "docker compose logs --tail=100 api"
        },
        {
          "text": "停止并删除所有容器",
          "code": "docker compose down -v"
        },
        {
          "text": "重建所有服务",
          "code": "docker compose up -d --build"
        },
        {
          "text": "列出所有镜像",
          "code": "docker images"
        }
      ],
      "answer": 0,
      "explain": "logs --tail=100 api 只读 api 的最近 100 行，适合快速排障；其他命令会改状态或看不到应用日志。"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-2-02",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "只看 API 最近 100 行日志 · 变式 2",
      "prompt": "Compose 栈里只要看 api 服务最近 100 行日志，选哪条？",
      "options": [
        {
          "text": "跟踪 api 最近 100 行",
          "code": "docker compose logs --tail=100 api"
        },
        {
          "text": "列出所有镜像",
          "code": "docker images"
        },
        {
          "text": "停止并删除所有容器",
          "code": "docker compose down -v"
        },
        {
          "text": "重建所有服务",
          "code": "docker compose up -d --build"
        }
      ],
      "answer": 0,
      "explain": "logs --tail=100 api 只读 api 的最近 100 行，适合快速排障；其他命令会改状态或看不到应用日志。"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-2-03",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "只看 API 最近 100 行日志 · 变式 3",
      "prompt": "Compose 栈里只要看 api 服务最近 100 行日志，选哪条？",
      "options": [
        {
          "text": "重建所有服务",
          "code": "docker compose up -d --build"
        },
        {
          "text": "列出所有镜像",
          "code": "docker images"
        },
        {
          "text": "跟踪 api 最近 100 行",
          "code": "docker compose logs --tail=100 api"
        },
        {
          "text": "停止并删除所有容器",
          "code": "docker compose down -v"
        }
      ],
      "answer": 2,
      "explain": "logs --tail=100 api 只读 api 的最近 100 行，适合快速排障；其他命令会改状态或看不到应用日志。"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-2-04",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "只看 API 最近 100 行日志 · 变式 4",
      "prompt": "Compose 栈里只要看 api 服务最近 100 行日志，选哪条？",
      "options": [
        {
          "text": "重建所有服务",
          "code": "docker compose up -d --build"
        },
        {
          "text": "列出所有镜像",
          "code": "docker images"
        },
        {
          "text": "跟踪 api 最近 100 行",
          "code": "docker compose logs --tail=100 api"
        },
        {
          "text": "停止并删除所有容器",
          "code": "docker compose down -v"
        }
      ],
      "answer": 2,
      "explain": "logs --tail=100 api 只读 api 的最近 100 行，适合快速排障；其他命令会改状态或看不到应用日志。"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-2-05",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "只看 API 最近 100 行日志 · 变式 5",
      "prompt": "Compose 栈里只要看 api 服务最近 100 行日志，选哪条？",
      "options": [
        {
          "text": "跟踪 api 最近 100 行",
          "code": "docker compose logs --tail=100 api"
        },
        {
          "text": "列出所有镜像",
          "code": "docker images"
        },
        {
          "text": "停止并删除所有容器",
          "code": "docker compose down -v"
        },
        {
          "text": "重建所有服务",
          "code": "docker compose up -d --build"
        }
      ],
      "answer": 0,
      "explain": "logs --tail=100 api 只读 api 的最近 100 行，适合快速排障；其他命令会改状态或看不到应用日志。"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-2-06",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "只看 API 最近 100 行日志 · 变式 6",
      "prompt": "Compose 栈里只要看 api 服务最近 100 行日志，选哪条？",
      "options": [
        {
          "text": "停止并删除所有容器",
          "code": "docker compose down -v"
        },
        {
          "text": "跟踪 api 最近 100 行",
          "code": "docker compose logs --tail=100 api"
        },
        {
          "text": "列出所有镜像",
          "code": "docker images"
        },
        {
          "text": "重建所有服务",
          "code": "docker compose up -d --build"
        }
      ],
      "answer": 1,
      "explain": "logs --tail=100 api 只读 api 的最近 100 行，适合快速排障；其他命令会改状态或看不到应用日志。"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-2-07",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "只看 API 最近 100 行日志 · 变式 7",
      "prompt": "Compose 栈里只要看 api 服务最近 100 行日志，选哪条？",
      "options": [
        {
          "text": "跟踪 api 最近 100 行",
          "code": "docker compose logs --tail=100 api"
        },
        {
          "text": "重建所有服务",
          "code": "docker compose up -d --build"
        },
        {
          "text": "列出所有镜像",
          "code": "docker images"
        },
        {
          "text": "停止并删除所有容器",
          "code": "docker compose down -v"
        }
      ],
      "answer": 0,
      "explain": "logs --tail=100 api 只读 api 的最近 100 行，适合快速排障；其他命令会改状态或看不到应用日志。"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-2-08",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "只看 API 最近 100 行日志 · 变式 8",
      "prompt": "Compose 栈里只要看 api 服务最近 100 行日志，选哪条？",
      "options": [
        {
          "text": "列出所有镜像",
          "code": "docker images"
        },
        {
          "text": "重建所有服务",
          "code": "docker compose up -d --build"
        },
        {
          "text": "跟踪 api 最近 100 行",
          "code": "docker compose logs --tail=100 api"
        },
        {
          "text": "停止并删除所有容器",
          "code": "docker compose down -v"
        }
      ],
      "answer": 2,
      "explain": "logs --tail=100 api 只读 api 的最近 100 行，适合快速排障；其他命令会改状态或看不到应用日志。"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-2-09",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "只看 API 最近 100 行日志 · 变式 9",
      "prompt": "Compose 栈里只要看 api 服务最近 100 行日志，选哪条？",
      "options": [
        {
          "text": "重建所有服务",
          "code": "docker compose up -d --build"
        },
        {
          "text": "列出所有镜像",
          "code": "docker images"
        },
        {
          "text": "跟踪 api 最近 100 行",
          "code": "docker compose logs --tail=100 api"
        },
        {
          "text": "停止并删除所有容器",
          "code": "docker compose down -v"
        }
      ],
      "answer": 2,
      "explain": "logs --tail=100 api 只读 api 的最近 100 行，适合快速排障；其他命令会改状态或看不到应用日志。"
    },
    {
      "id": "z146-fs-capstone-command-capstone-command-2-10",
      "subject": "capstone",
      "type": "command",
      "points": 0.1,
      "title": "只看 API 最近 100 行日志 · 变式 10",
      "prompt": "Compose 栈里只要看 api 服务最近 100 行日志，选哪条？",
      "options": [
        {
          "text": "停止并删除所有容器",
          "code": "docker compose down -v"
        },
        {
          "text": "列出所有镜像",
          "code": "docker images"
        },
        {
          "text": "跟踪 api 最近 100 行",
          "code": "docker compose logs --tail=100 api"
        },
        {
          "text": "重建所有服务",
          "code": "docker compose up -d --build"
        }
      ],
      "answer": 2,
      "explain": "logs --tail=100 api 只读 api 的最近 100 行，适合快速排障；其他命令会改状态或看不到应用日志。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-01",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 1",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-02",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 2",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-03",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 3",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-04",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 4",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-05",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 5",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-06",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 6",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-07",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 7",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 0,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-08",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 8",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-09",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 9",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-10",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 10",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-11",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 11",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-12",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 12",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-13",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 13",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        }
      ],
      "answer": 0,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-14",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 14",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-15",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 15",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-16",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 16",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-17",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 17",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-18",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 18",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-19",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 19",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-20",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 20",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        }
      ],
      "answer": 0,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-21",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 21",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-22",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 22",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-23",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 23",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-24",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 24",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 0,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-25",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 25",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-26",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 26",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-27",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 27",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-28",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 28",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-29",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 29",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-30",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "数据库没就绪，API 为什么启动失败？ · 变式 30",
      "prompt": "部署时 API 偶尔在数据库还没准备好时启动，迁移失败。看 compose 配置，选正确修复。",
      "code": "services:\n  api:\n    build: .\n    depends_on:\n      - db\n    ports:\n      - \"3000:3000\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把 PostgreSQL 换成 SQLite"
        },
        {
          "text": "给 db 加 healthcheck，等 service_healthy 再启动 API，迁移保留重试",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "services:\n  api:\n    build: ."
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证启动顺序，不保证数据库可接受连接。给 db 配 healthcheck，并用 condition: service_healthy 才是真正的就绪门禁；启动迁移再加重试更稳。删依赖、换 SQLite、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-01",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 1",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-02",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 2",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-03",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 3",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-04",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 4",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-05",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 5",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-06",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 6",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-07",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 7",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-08",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 8",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-09",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 9",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-10",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 10",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-11",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 11",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-12",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 12",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-13",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 13",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-14",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 14",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        }
      ],
      "answer": 0,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-15",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 15",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-16",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 16",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-17",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 17",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        }
      ],
      "answer": 0,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-18",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 18",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-19",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 19",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-20",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 20",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-21",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 21",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-22",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 22",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-23",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 23",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        }
      ],
      "answer": 0,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-24",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 24",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-25",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 25",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-26",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 26",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-27",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 27",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-28",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 28",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        }
      ],
      "answer": 2,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-29",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 29",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        },
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        }
      ],
      "answer": 3,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    },
    {
      "id": "z146-fs-capstone-debug-capstone-debug-2-30",
      "subject": "capstone",
      "type": "debug",
      "points": 0.1,
      "title": "迁移为什么在数据库就绪前执行？ · 变式 30",
      "prompt": "API 启动时立即跑迁移，但 Postgres 还没接受连接。选最稳的 compose 修复。",
      "code": "services:\n  api:\n    depends_on:\n      - db\n    command: sh -c \"npm run migrate && npm start\"\n  db:\n    image: postgres:16",
      "options": [
        {
          "text": "把迁移命令删掉",
          "code": "command: npm start"
        },
        {
          "text": "给 db 加健康检查，等 service_healthy 再启动 API",
          "code": "depends_on:\n  db:\n    condition: service_healthy"
        },
        {
          "text": "删掉 depends_on",
          "code": "# depends_on removed"
        },
        {
          "text": "给 api 加 restart: always",
          "code": "restart: always"
        }
      ],
      "answer": 1,
      "explain": "depends_on 默认只保证容器启动顺序，不保证数据库可连接。healthcheck + condition: service_healthy 才是真正的就绪门禁；删依赖、删迁移、无限重启都只是掩盖问题。"
    }
  ]
});

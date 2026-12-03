# Study Skills

四个用于课程学习的 Codex Skill，分别处理课程讲义、习题、聊天中的知识讲解和已有对话的整理。全部通过显式选用启动。

| Skill | 适合的任务 | 交付 |
| --- | --- | --- |
| [Test Paper](testpraper/SKILL.md)（`$testpraper`） | 把讲义、课件或笔记整理成自学资料，包含分章讲解、多选自测、知识汇总和应试速查 | Markdown、PDF |
| [Exerpaper](exerpaper/SKILL.md)（`$exerpaper`） | 保留原题和翻译，逐题讲解，附单选自测和考点总结。明确要求「满分解答」时，再加独立的标准解答 | Markdown、PDF |
| [Knowledge Explainer](knowledge-explainer/SKILL.md)（`$knowledge-explainer`） | 在聊天中用中文讲解概念、习题或论文。交代必要术语、公式用途和关键推理，按需要配例子和图 | 中文讲解和自测 |
| [Context Summary](context-summary/SKILL.md)（`$context-summary`） | 忠实整理已有对话，保留公式、例子和图表，并补章节小结及全文知识汇总 | Markdown、PDF |

## 安装到 Codex

在 Windows PowerShell 中运行以下命令。四个文件夹需要放在同一个 Skill 目录里，方便读取共享规则和导出工具。安装命令会更新目标目录中的同名文件。

```powershell
git clone https://github.com/kkkkkkdddddd/studyskills.git
Set-Location studyskills
$studySkillRoot = Join-Path $env:USERPROFILE '.codex/skills'
New-Item -ItemType Directory -Path $studySkillRoot -Force | Out-Null
Copy-Item -LiteralPath '.\testpraper', '.\exerpaper', '.\knowledge-explainer', '.\context-summary' -Destination $studySkillRoot -Recurse -Force
```

在 Codex 中输入 `$`，选择所需的 Skill，再附上材料或说明对话范围。界面显示名为 **Test Paper**，调用标识沿用仓库目录名 `$testpraper`。

## Codex 个性化提示

打开 **Codex 设置 → 个性化 → 自定义指令**，复制下面的提示词到输入框并保存。可以按需要保留整段或选用其中的部分。如果你的 Python 环境名称不同，把 `audioenv` 换成自己的环境名。

```text
# Python 环境

- 运行 Python 时优先使用 audioenv。
- 未经我明确同意，不要在任何 Python 环境中安装依赖。得到授权后，先激活目标环境，再安装。
- 使用 python -s 或 PYTHONNOUSERSITE=1 避免混入用户级依赖。新建虚拟环境时保持依赖隔离。

# 知识讲解与题目解析

仅在我明确请你讲解某个概念、题目或论文时应用本节。默认用中文讲解。日常对话、论文写作和其他任务遵循各自的要求。

- 用 ELI5 的方式把内容从头讲清楚，同时保持严谨。必要术语首次出现时解释其含义，重要术语附英文。讲解结束后给几道相关的选择题自测。
- 如果一个例子能帮助理解公式、定理或命题，就选简单数据带我走一遍。复杂结构或过程可以用图辅助讲解。
- 写公式前说明这一步为什么用它、要解决什么问题。写完后解释每个符号的含义和公式的适用条件。
- 简单加减乘除直接给结果。证明、极限、积分等保留关键推理，说明用了什么方法、为什么能这样做、需要满足什么条件。

# 论文评阅

我明确请你评阅论文时，独立判断，给出客观、准确的评价，并说明判断依据。

# 对话整理

我明确请你整理已有对话时，按主题归纳，保留原有讲解深度以及支撑理解的公式、例子、图表和结论。每章末附知识点，全篇末附综合总结，有哪些内容就归纳哪些。用中文交付 Markdown，并从同一份 Markdown 导出 PDF，正文为黑色 10 pt。交付前核对内容、总结和排版。
```

## 调用示例

- `$testpraper 根据这份讲义整理一份可自学的复习资料，重点讲清定理的条件和怎么用。`
- `$exerpaper 讲解这份习题，保留英文原题和中文翻译，每题附自测。`
- `$exerpaper 讲解第 3 题，并附满分解答。`
- `$knowledge-explainer 从头讲一下什么是多项式时间，用一个小例子带我算一遍。`
- `$context-summary 整理这段对话，保留推导、例子和图，交付 Markdown 和 PDF。`

## 文档与导出

Test Paper 和 Exerpaper 共用[详细讲解规则](knowledge-explainer/references/explanation-style.md)。两者的 Markdown 和 PDF 都有编号目录，PDF 使用黑字白底，中文正文为仿宋 12 pt，三级标题字号为 15、14、12 pt，英文使用 Times New Roman。Context Summary 的 PDF 正文为 10 pt。

[Markdown 转 PDF 指南](testpraper/references/markdown-pdf.md)给出 Windows 上的 Pandoc、XeLaTeX 和 Mermaid 渲染流程。使用该流程时，需要本机字体，以及在有 Mermaid 图时使用的 Node.js、Playwright、Chromium 和本地 Mermaid 浏览器包。也可以使用能保留中文、公式、表格和图的其他导出工具。

[Exerpaper 讲解样稿](exerpaper/references/sample-walkthrough.md)使用自编题，展示怎样从题干带读者走到答案。`examples/` 目录保留早期 LaTeX 版示例。

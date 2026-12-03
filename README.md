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

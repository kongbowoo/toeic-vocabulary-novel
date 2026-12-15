# Chapter publication standard / 完整章节发布规范

每章必须完整发布，不能仅提交故事或词表，也不能用摘要代替分析。

## chapters/chapter-NN.md

- [ ] 英文正文（第4章起600–900词）与完整中文翻译
- [ ] 新词表：词头、音标、词性、中文释义、语境例句
- [ ] 历史词汇复现及来源（正文与补充材料分别统计）
- [ ] 商务搭配、词汇家族、易混词辨析及例句
- [ ] 语法结构、原文例句、中文解释、拓展例句
- [ ] 商务对话及中文翻译
- [ ] 学习任务清单
- [ ] 链接至完整练习及答案解析

## exercises/chapter-NN-quiz.md

- [ ] 全部题干与选项，不省略阅读材料
- [ ] Part 5、6、7 模拟题（每章15题：8/4/3）
- [ ] Part 6/7 完整邮件、通知、文章等材料

## answers/answer-key.md

- [ ] 每题正确答案、中文解析、语法或词汇考点
- [ ] 干扰项说明或阅读依据

## 发布检查

- [ ] 更新双语 README、词汇 CSV 与索引、学习进度
- [ ] 核查新增词头不重复，练习与答案数量一致
- [ ] 交互组件转为 Markdown 静态等价内容；保留题目、数据、公式、说明，不上传个人作答记录
- [ ] GitHub 提交成功后才报告已同步；未完成项如实记录

## Mandatory standalone chapter structure

All chapters must contain these exact level-two headings in order. Keep complete exercises only in exercises/chapter-NN-quiz.md and answers only in answers/answer-key.md. Link both from module 11; verify links and question-answer alignment.

- [ ] 01. Story
- [ ] 02. Chinese Translation
- [ ] 03. New Vocabulary
- [ ] 04. Vocabulary in Context
- [ ] 05. Vocabulary Review
- [ ] 06. Collocations
- [ ] 07. Word Families
- [ ] 08. Confusing Words
- [ ] 09. Grammar Focus
- [ ] 10. Business Dialogue
- [ ] 11. Study Checklist

## Chapter footer navigation

章末导航统一按「上一章 · 章节目录 · 本章练习 · 本章答案 · 词汇索引 · 学习进度 · 下一章」排列。章节目录指向中文版 README 的章节区，本章答案定位到答案页的对应章标题。首章省略上一章，最新一章在后续章节发布前省略下一章。已有的综合复习链接可放在导航上方一行。

## Chapter illustration

Place a unique 16:9 story-themed illustration immediately after the chapter title and before module 01. Store JPEG assets at `assets/images/chapter-XX.jpg` and reference them as `![Descriptive scene](../assets/images/chapter-XX.jpg)`. Maintain consistent character appearance and visual style. Verify the image exists before publishing the chapter.



## TOEIC Quiz Markdown Formatting Standard / 测试题排版规范（强制）

适用于所有章节的独立测试文件 `exercises/chapter-NN-quiz.md`，并纳入 QG-07。

- 题干必须使用独立的加粗段落，例如：`**9. Blank 9**`。
- A–D 选项必须使用顶层无序列表，每个选项格式为 `- A. option text`。
- 禁止将选项写成题目有序列表的嵌套子列表；禁止选项行前带三个或更多空格。
- 题干与选项之间保留一个空行；选项之间不插入空行；四个选项结束后空一行再开始下一题。
- 不使用有序列表承载题目编号，以避免选项列表嵌套或编号重排。
- 每章15题，编号连续1–15；每题恰好四个选项A、B、C、D。
- Part 6 的短文/邮件正文与 Blank 9–12 题目区分清楚；Part 7 阅读材料与对应问题区分清楚。
- 发布前检查源文件：15个加粗题干、60个顶层选项、无缩进选项、无重复/缺失编号。
- 发布后回读 GitHub 文件；如可用，检查 GitHub 实际渲染效果。源文件结构检查不得冒充浏览器视觉验收。

标准示例：

```markdown
**9. Blank 9**

- A. review
- B. export
- C. graduate
- D. attract

**10. Blank 10**

- A. agency
- B. appointment
- C. building
- D. specialist
```

## Mandatory Quality Gate / 强制质量门禁

适用于所有60章（含已发布章节的追溯审校）。第6章起执行发布前门禁。流程：创作 → 审校 → 修正 → 验收 → 发布 → GitHub 回读验证。

| ID | 检查项 | 通过条件 |
|---|---|---|
| QG-01 | 英文质量 | 语法、拼写、标点、自然表达及 TOEIC 750 难度适宜；第4章起正文600–900词 |
| QG-02 | 双语翻译 | 逐段核对英文与中文，检查漏译、错译及语义偏差 |
| QG-03 | 词汇覆盖 | 按60章配额核对独立词头、连续编号、正文词形及复现证据；区分正文与补充材料；全书目标2500 |
| QG-04 | 知识讲解 | 核对音标、词性、释义、双语例句、搭配、词族、易混词和语法分析 |
| QG-05 | 练习质量 | 每章15题；Part 5八题、Part 6四题、Part 7三题；逐题核对选项、唯一答案、干扰项、阅读证据及解析；独立练习与集中答案对应，正文仅保留入口 |
| QG-06 | 小说连贯性 | 核对前章正式版本、人物关系、时间线、场景和情节；不得擅自改写既定事实 |
| QG-07 | 排版与插图 | 11个二级标题按序；三级标题、词汇及题目编号、表格、空行、导航正确；章首16:9插图与剧情匹配，人物和风格一致，图片文件存在 |
| QG-08 | 发布完整性 | 章节、练习、答案、CSV、索引、双语README及进度一致；提交后回读核验 |

### Severity and release decision / 分级及发布判定

- P0：错误答案、核心事实矛盾、缺失必要模块或文件、重复核心词头等阻断性问题。
- P1：翻译偏差、语法错误、复现证据缺失、插图不匹配、排版或链接错误等必须修复的问题。
- P2：不影响正确性的措辞和风格优化；记录并在验收前处理，或明确记录经用户批准的例外。
- 每项状态为 PASS / FAIL / NOT VERIFIED。未核实不得标为通过；任一门禁未通过不得标为正式完成。
- 每章记录检查项、文件及小节、问题依据、修复内容、验证方法和最终状态。发布前检查内容，发布后回读检查实际文件；不把人工审校描述为自动化测试。
- 前五章现有结构检查不等于全部质量门禁通过，须追溯审校。旧章正文长度例外仅限第1–3章；其他标准不豁免。

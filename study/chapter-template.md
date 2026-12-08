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
- [ ] Part 5、6、7 模拟题（第4章起10–15题）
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

All chapters must contain these exact level-two headings in order. Embed complete exercises and answers, while retaining matching standalone exercise and central answer files. Verify both copies after edits.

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
- [ ] 11. TOEIC Practice
- [ ] 12. Answer Key
- [ ] 13. Study Checklist

## Chapter illustration

Place a unique 16:9 story-themed illustration immediately after the chapter title and before module 01. Store JPEG assets at `assets/images/chapter-XX.jpg` and reference them as `![Descriptive scene](../assets/images/chapter-XX.jpg)`. Maintain consistent character appearance and visual style. Verify the image exists before publishing the chapter.

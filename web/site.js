const app = document.querySelector('#app');
const repository = 'https://github.com/kongbowoo/toeic-vocabulary-novel/blob/main/';
const text = async path => {
  const response = await fetch(path);
  if (!response.ok) throw new Error(path);
  return response.text();
};
const escape = value => String(value).replace(/[&<>"']/g, c =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
const inline = value => escape(value).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
function saved() {
  try { return JSON.parse(localStorage.getItem('toeic-novel-progress-v1')) || {}; }
  catch { return {}; }
}
function save(value) {
  try { localStorage.setItem('toeic-novel-progress-v1', JSON.stringify(value)); return true; }
  catch { return false; }
}
const chapterRows = value => Array.from(value.matchAll(/^- \[(\d+) — ([^\]]+)\]\(chapters\/chapter-\d+\.md\)/gm), ([, id, title]) => [id, title]);
const catalog = Promise.all([text('README.zh-CN.md'), text('README.md')]).then(([zh, en]) => {
  const english = Object.fromEntries(chapterRows(en));
  return chapterRows(zh).map(([id, title]) => ({id, title, en:english[id] || ''}));
});
let answers;
const button = (url, label, secondary = false) => `<a class="button${secondary ? ' secondary' : ''}" href="${url}">${label}</a>`;
const source = id => `${repository}chapters/chapter-${id}.md`;
const cover = (id, style = 'cover') => `<img class="${style}" src="assets/images/chapter-${id}.jpg" alt="" width="1672" height="941">`;
function cards(chapters) {
  return `<ul class="chapter-grid">${chapters.map(({id,title,en}) => `<li><a href="#read/${id}">${id} · ${escape(title)}</a><span class="muted">${escape(en)}</span><a href="#quiz/${id}">在线练习</a></li>`).join('')}</ul>`;
}
function story(markdown, lang) {
  const parts = markdown.split(/^## \d+\. .+$/m);
  const value = parts[lang === 'zh' ? 2 : 1] || '';
  return value.trim().split(/\n\s*\n/).map(p => `<p>${inline(p)}</p>`).join('');
}
function quizParts(markdown, key, id) {
  const block = key.split(/^## \[Chapter (\d+)\].*$/m);
  const index = block.indexOf(id);
  const solution = new Map();
  for (const match of (block[index + 1] || '').matchAll(/^(\d+)\. \*\*([A-D])\*\*\s*[—–-]\s*([\s\S]*?)(?=^\d+\. \*\*[A-D]|$(?![\s\S]))/gm)) {
    solution.set(Number(match[1]), {correct:match[2], explanation:match[3].trim()});
  }
  return markdown.split(/^## (?=Part [567])/m).slice(1).map(part => {
    const [heading, ...lines] = part.split('\n');
    const body = lines.join('\n');
    const pieces = body.split(/^\*\*(\d+)\. (.*?)\*\*\s*$/m);
    const questions = [];
    for (let i = 1; i < pieces.length; i += 3) {
      const number = Number(pieces[i]);
      const choices = Array.from(pieces[i+2].matchAll(/^- ([A-D])\. (.+)$/gm), ([, letter, label]) => ({letter,label}));
      if (!solution.has(number) || choices.length !== 4 || new Set(choices.map(c => c.letter)).size !== 4) throw new Error(`Question ${id}/${number}`);
      questions.push({number,title:pieces[i+1],choices,...solution.get(number)});
    }
    return {heading, passage:pieces[0].trim(), questions};
  });
}
export {quizParts};
function assessment(parts, id) {
  const questions = parts.flatMap(part => part.questions);
  if (questions.length !== 15 || questions.some((q,i) => q.number !== i+1)) throw new Error('Missing questions');
  return `<form id="assessment">${parts.map(part => `<section><h2>${escape(part.heading)}</h2>${part.passage ? `<div class="passage" lang="en">${inline(part.passage)}</div>` : ''}${part.questions.map(q => `<fieldset data-number="${q.number}"><legend lang="en">${q.number}. ${inline(q.title)}</legend>${q.choices.map(c => `<label class="option" lang="en"><input type="radio" name="q${q.number}" value="${c.letter}"> <span>${c.letter}. ${inline(c.label)}</span></label>`).join('')}<div class="feedback"></div></fieldset>`).join('')}</section>`).join('')}<div class="actions"><button>交卷评分</button><button type="button" class="secondary" id="retry" hidden>再做一次</button></div><p id="score" role="status" tabindex="-1"></p></form>`;
}
function wireAssessment(parts, id) {
  const form = document.querySelector('#assessment');
  const score = document.querySelector('#score');
  const retry = document.querySelector('#retry');
  const questions = parts.flatMap(part => part.questions);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const entries = new FormData(form);
    const answered = questions.filter(q => entries.has('q'+q.number)).length;
    let correct = 0;
    for (const q of questions) {
      const field = form.querySelector(`[data-number="${q.number}"]`);
      const selected = entries.get('q'+q.number);
      const ok = selected === q.correct;
      correct += Number(ok);
      field.classList.add(ok ? 'correct' : 'incorrect');
      field.querySelector('.feedback').innerHTML = `<p class="result">${ok ? '答对' : selected ? '答错' : '未作答'} · 正确答案 ${q.correct}</p><p class="explanation">${inline(q.explanation)}</p>`;
    }
    for (const input of form.querySelectorAll('input, button[type="submit"], button:not([type])')) input.disabled = true;
    const record = saved();
    record[id] = {correct, total:questions.length};
    const persisted = save(record);
    score.textContent = `得分 ${correct} / ${questions.length}（正确率 ${Math.round(correct / questions.length * 100)}%，已作答 ${answered} 题）${persisted ? '' : '。此浏览器无法保存学习记录'}`;
    retry.hidden = false;
    score.focus();
  });
  retry.addEventListener('click', () => { void render(); });
}
let revision = 0;
async function render() {
  const run = ++revision;
  const [page, id, mode] = location.hash.slice(1).split('/');
  try {
    const chapters = await catalog;
    const current = chapters.find(c => c.id === id);
    if (run !== revision) return;
    if (page === 'progress') {
      const progress = saved();
      const completed = chapters.filter(c => progress[c.id]);
      app.innerHTML = `<h1>学习记录</h1><p>已完成 ${completed.length} / ${chapters.length} 章练习。成绩保存在当前浏览器。</p>${completed.length ? `<ul class="chapter-grid">${completed.map(c => `<li><a href="#quiz/${c.id}">${escape(c.title)}</a><p>${progress[c.id].correct} / ${progress[c.id].total} 分</p></li>`).join('')}</ul>` : button('#chapters','选一章练习')}`;
    } else if (current && page === 'read') {
      const markdown = await text(`chapters/chapter-${id}.md`);
      if (run !== revision) return;
      const lang = mode === 'zh' ? 'zh' : 'en';
      const previous = chapters[chapters.indexOf(current)-1], next = chapters[chapters.indexOf(current)+1];
      app.innerHTML = `<article><p><a href="#chapters">← 章节目录</a></p><p class="eyebrow">CHAPTER ${id}</p><h1>${escape(current.title)}</h1><p class="muted" lang="en">${escape(current.en)}</p>${cover(id)}<div class="actions">${button('#read/'+id+'/'+(lang === 'zh' ? 'en' : 'zh'),lang === 'zh' ? '读英文原文' : '读中文译文',true)}${button('#quiz/'+id,'本章练习')}<a href="${source(id)}#03-new-vocabulary">词汇与搭配</a></div><div class="story" lang="${lang}">${story(markdown,lang)}</div><div class="actions">${previous ? button('#read/'+previous.id+'/'+lang,'上一章',true) : ''}${button('#quiz/'+id,'本章练习')}${next ? button('#read/'+next.id+'/'+lang,'下一章',true) : ''}</div></article>`;
    } else if (current && page === 'quiz') {
      answers ||= text('answers/answer-key.md').catch(error => { answers = undefined; throw error; });
      const [markdown,key] = await Promise.all([text(`exercises/chapter-${id}-quiz.md`), answers]);
      if (run !== revision) return;
      const parts = quizParts(markdown,key,id);
      app.innerHTML = `<article class="assessment"><p><a href="#read/${id}">← 返回正文</a></p><p class="eyebrow">CHAPTER ${id} · PRACTICE</p><h1>${escape(current.title)} · 练习</h1><p class="muted">15 道单选题 · 建议用时 15 分钟 · 未答按错题计</p>${assessment(parts,id)}</article>`;
      wireAssessment(parts,id);
    } else {
      app.innerHTML = `${page === 'chapters' ? '' : `<section class="hero"><div><p class="eyebrow">TOEIC 双语读本</p><h1>办公室之外的爱情</h1><p>跟着艾玛和丹尼尔读职场故事，在章节练习中巩固词汇、语法和阅读。</p><div class="actions">${button('#read/01','开始阅读')}${button('#quiz/01','在线做题',true)}</div></div>${cover('12','hero-image')}</section>`}<section><h2>章节目录</h2><p class="muted">${chapters.length} 章 · 中英双语 · 每章 15 道题</p>${cards(chapters)}</section>`;
    }
    window.scrollTo(0,0);
  } catch {
    if (run !== revision) return;
    app.innerHTML = '<p class="panel" role="alert">暂时无法加载内容。请刷新页面后重试。</p><a href="#chapters">回到章节目录</a>';
  }
}
window.addEventListener('hashchange', render);
void render();

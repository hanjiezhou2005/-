"""Build a verified study card index from the Recall Word checklist."""
import ast
import json
import re
import sys
from collections import Counter
from pathlib import Path
from docx import Document

def check(ok, msg):
    if not ok:
        raise ValueError(msg)

def lines(p, heading):
    check(p.text.startswith(heading+' '), p.text[:32])
    runs = []
    for r in p.runs:
        txt = r.text
        if not txt:
            continue
        if not runs:
            txt = txt.removeprefix(heading).lstrip()
        if txt:
            mark = 2 if str(r.font.color.rgb) == 'A62D32' else int(bool(r.bold))
            if runs and runs[-1][1] == mark:
                runs[-1][0] += txt
            else:
                runs.append([txt, mark])
    check(''.join(t for t,_ in runs)==p.text[len(heading):].lstrip(), '段落内容丢失')
    return runs

# Use only static data in the template. Do not execute code from an attachment.
source = Path('recall.template').read_text().split('var qx=',1)[1]
bank = {}
for item in source.split('{id:"mayuan-2026fall-')[1:]:
    ref, rest = item.split('",chapterId:',1)
    before, opts = rest.split(',options:[',1)
    fields, rawstem = before.split(',stem:',1)
    chapter,number,kind=re.fullmatch(r'"(c\d\d)",sourceNumber:(\d+),type:"(\w+)"', fields).groups()
    check(ref==f'{chapter}-{kind}-{int(number):03d}' and ref not in bank,ref)
    answers = json.loads(opts.split('],answerOptionIds:',1)[1].split(',explanation:',1)[0])
    bank[ref] = ast.literal_eval(rawstem), ''.join(answers)
check(len(bank)==1176, '完整版题量变化')
doc=Document(sys.argv[1])
ps=doc.paragraphs
cards={}
links={}
counts=Counter()
topics=set()
chapter=-1
for i,p in enumerate(ps):
    if p.style.name=='Heading 1':
        chapter+=1
        chapter_label=p.text.split()[0]
        topic=None
    if p.style.name=='Heading 2' and p.text.startswith('专题 '):
        topic=p.text.split(maxsplit=2)[2]
        topics.add((chapter,topic))
    if p.style.name!='Heading 3':
        continue
    uid,title,n=re.fullmatch(r'(\d-\d+)\s+(.+?)（(\d+)题）',p.text).groups()
    check(uid not in cards and int(uid[0])==chapter and topic, uid)
    learn=lines(ps[i+1],'必背')
    trap=lines(ps[i+2],'易错辨析')
    check(any(mark==2 for _,mark in learn), uid+'缺重点')
    warning=''
    raw=''.join(t for t,k in trap)
    if '多23、65原答案' in raw:
        trap=[['关于社会形态由低到高的表述，不要仅凭原题中某一选项被排除就下结论。',0]]
        warning='第三章多选第 23、65 题的参考答案待核，请对照教材。'
    if uid=='4-38':
        trap=[['“获得平均利润”的表述较宽泛。',0],['严格区分借贷利息与全部平均利润',2],['，不要把所有资本都解释为直接取得完整平均利润。',0]]
        warning='这一考点的题库表述需结合教材核对。'
    check(not re.search(r'原答案|[A-E]{2,}|[A-E]项|应选[ A-E]', ''.join(t for t,k in learn+trap)),uid+' 可能含答案')
    cards[uid]=dict(title=title,chapter=chapter_label,topic=topic,learn=learn,trap=trap,warning=warning)
    items=ps[i+3].text.split(maxsplit=1)[1].split('、')
    check(len(items)==int(n),uid+' 题数不符')
    for code in items:
        t,num,answer=re.fullmatch(r'([单多判])(\d+)\[([A-Z]+)(?:（[对错]）)?\]※?',code).groups()
        kind={'单':'single','多':'multiple','判':'boolean'}[t]
        key=f'c{chapter:02}-{kind}-{int(num):03}'
        check(key not in links and bank[key][1]==answer, key+' 重复或答案不符')
        links[key]=uid
        counts[chapter]+=1
check(set(links)==set(bank) and len(cards)==299 and len(topics)==34 and chapter==7,'覆盖范围异常')
core=json.loads(Path('core.json').read_text())
check(len(core['questions'])==498,'精简题量变化')
for q in core['questions']:
    key=q['id'].removeprefix('core-')
    check(bank[key]==(q['stem'],''.join(q['answerOptionIds'])),key+' 题干或答案不符')
    check('（'+links[key]+'）' in q['tags'][1],key+' 标签冲突')
print('学科清单',len(topics),'专题',len(cards),'考点',len(links),'原题',len(core['questions']),'精简版题',sorted(counts.items()))
print('按教材复核',[uid for uid,c in cards.items() if c['warning']])
Path('study.json').write_text(json.dumps({'cards':cards,'links':links},ensure_ascii=False,separators=(',',':')))

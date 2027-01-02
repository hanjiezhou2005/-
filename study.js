// Each built-in bank uses a different prefix for the same reference number.
function studyFor(bank, question) {
  const prefix = bank.id === qx.id ? qx.id + "-" : bank.id === coreBank.id ? "core-" : null;
  if (!prefix || !question.id.startsWith(prefix)) return null;
  const id = studyData.links[question.id.slice(prefix.length)];
  return id && {id, ...studyData.cards[id]};
}
function LearnGlyph({type="book", size=19}) {
  const paths = {
    book:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
    eye:"M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
    mask:"M2 8Q12 21 22 8M5 11l-2 3m6 1-1 3m7-3 1 3m3-7 2 3",
    chevron:"M9 6l6 6-6 6",
    bulb:"M9 17h6m-5 4h4m1-4c0-4 4-4 4-9a7 7 0 0 0-14 0c0 5 4 5 4 9",
  };
  return s.jsx("svg", {width:size,height:size,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",
    strokeWidth:1.85,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true,children:s.jsx("path",{d:paths[type]})});
}
function LearnButton({point, open, inline=false}) {
  if (!point) return null;
  return s.jsxs("button", {
    type:"button", className:inline?"learnInline":"learnBtn", onClick:()=>open("learn"), "aria-haspopup":"dialog",
    children:[s.jsx(LearnGlyph,{size:18}), inline?s.jsx("span",{children:point.title}):"看考点",
      inline && s.jsx(LearnGlyph,{type:"chevron",size:17})]
  });
}
function LearnCard({point, close, answered}) {
  const [masked,mask] = T.useState(false);
  const [shown,reveal] = T.useState([]);
  const area=T.useRef(null);
  function part(runs,section) {
    // Preserve the source emphasis while breaking longer comparisons into clauses.
    const length = runs.reduce((n,[text])=>n+text.length,0);
    let count=0, position=0;
    const chunks=[];
    for (const [text,mark] of runs) {
      let line="";
      for (const char of text) {
        count++;
        position++;
        line+=char;
        if (length>60 && count>=16 && length-position>=9 && "。；".includes(char)) {
          chunks.push([line,mark],["\n",0]);
          line="";
          count=0;
        }
      }
      if(line)chunks.push([line,mark]);
    }
    return chunks.map(([text,mark],i)=>{
      if (mark===0) return text;
      if (mark===1) return s.jsx("strong",{children:text},i);
      const id=section+i;
      if (!masked) return s.jsx("mark",{className:text.length<=9?"learnTerm":"",children:text},i);
      const hidden=!shown.includes(id);
      return s.jsx("button",{
        className:hidden?"learnBlank":"learnRevealed",
        type:"button", "aria-label":hidden?"揭开关键词 "+(i+1):text+"，再次遮住",
        style:hidden?{width:Math.min(8,Math.max(3.5,text.length*.86))+"em"}:undefined,
        onClick:()=>reveal(prev=>hidden?[...prev,id]:prev.filter(key=>key!==id)),
        children:hidden?"•••":text
      },i);
    });
  }
  function toggle(){
    mask(!masked);
    reveal([]);
    if(area.current) area.current.scrollTop=0;
  }
  return s.jsxs(s.Fragment,{children:[
    s.jsxs("div",{className:"learnScroll",ref:area,children:[
      s.jsxs("div",{className:"learnPath",children:[point.chapter," · ",point.topic]}),
      s.jsx("h3",{children:point.title}),
      s.jsxs("div",{className:"learnLabel",children:[s.jsx("i",{}),"必背",
        masked&&s.jsx("small",{children:"试着复述，点空白揭晓"})]}),
      s.jsx("p",{className:"learnText",children:part(point.learn,"body")}),
      s.jsxs("section",{className:"learnTrap",children:[
        s.jsxs("h4",{children:[s.jsx(LearnGlyph,{type:"bulb",size:18}),"易错辨析"]}),
        s.jsx("p",{className:"learnText",children:part(point.trap,"trap")}),
      ]}),
      point.warning && s.jsx("p",{className:"learnWarn",children:point.warning}),
      s.jsxs("div",{className:"learnSource",children:["《马原必背清单》",point.id]}),
    ]}),
    s.jsxs("div",{className:"learnActions",children:[
      s.jsxs("button",{type:"button",className:"btn",onClick:toggle,"aria-pressed":masked,
        children:[s.jsx(LearnGlyph,{type:masked?"eye":"mask"}),masked?"显示全部":"遮住重点"]}),
      s.jsx("button",{type:"button",className:"btn primary",onClick:close,children:answered?"返回原题":"回去答题"})
    ]})
  ]});
}

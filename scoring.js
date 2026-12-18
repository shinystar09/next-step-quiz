(function(root){
  'use strict';
  function evaluate(data,answers){
    if(!Array.isArray(answers)||answers.length!==data.questions.length)throw new Error('答案数量应与题目一致');
    if(answers.some(v=>v!==null&&(!Number.isInteger(v)||v<0||v>5)))throw new Error('答案应为0至5的整数，或尚未作答的null');
    const answered=answers.filter(v=>v!==null).length;
    const complete=answered===data.questions.length;
    const results=data.profiles.map(p=>{
      const selected=data.questions.flatMap((q,i)=>q.profile===p.id?[answers[i]]:[]);
      const valid=selected.filter(v=>v!==null&&v>0);
      const unknown=selected.filter(v=>v===0).length;
      const eligible=complete&&valid.length>=2;
      const score=eligible?valid.reduce((a,b)=>a+b,0)/valid.length:null;
      return {...p,count:valid.length,unknown,score,rank:null};
    });
    const ranked=results.filter(p=>p.score!==null).sort((a,b)=>b.score-a.score||data.profiles.findIndex(p=>p.id===a.id)-data.profiles.findIndex(p=>p.id===b.id));
    ranked.forEach(p=>{p.rank=1+ranked.filter(other=>other.score>p.score+1e-9).length;});
    const leaders=ranked.filter(p=>p.rank===1);
    const top=ranked.filter(p=>p.rank<=3);
    return {complete,answered,results,ranked,leaders,top,unknown:answers.filter(v=>v===0).length};
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={evaluate};
  root.EXPLORE_SCORE={evaluate};
})(typeof window!=='undefined'?window:globalThis);

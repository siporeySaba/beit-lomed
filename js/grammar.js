/* מאגר שאלות דקדוק באנגלית: משותף למשחק "דקדוק באנגלית" ולדף העבודה להדפסה.
   GRAM.make(topic) מחזיר שאלה: {t, ins, pic, s, opts, a, full, ex}
   s הוא המשפט, ו־___ מסמן את המקום החסר. a הוא המיקום של התשובה הנכונה ב־opts. */
(function(){
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const B='___';
const art=w=>(/^[aeiou]/i.test(w)?'an ':'a ')+w;
const uniq=a=>[...new Set(a)];
const L=x=>`<span dir="ltr">${x}</span>`;
/* שאלה עם תשובה נכונה ראשונה ומסיחים אחריה */
const Q=(t,ins,s,right,wrong,full,ex,pic='')=>{const opts=uniq([right,...wrong.filter(w=>w!==right)]);return{t,ins,pic,s,opts,a:0,full,ex}};

const R=(...l)=>l.join('<br>');
const T=[
 {id:'plural',n:'יחיד ורבים',en:'plurals',ic:'🍎',page:'9',
  rule:R('רוב המילים מקבלות <b>s</b>: '+L('cat → cats'),'נגמרת ב־'+L('s, x, sh, ch, o')+' מקבלת <b>es</b>: '+L('box → boxes'),'עיצור ואחריו <b>y</b> מקבל <b>ies</b>: '+L('baby → babies'),'מילים מיוחדות: '+L('man → men')+' · '+L('child → children')+' · '+L('foot → feet'))},
 {id:'pron',n:'כינויי גוף',en:'pronouns',ic:'👧',page:'10',
  rule:R('אני = '+L('<b>I</b>')+' · אתה / את / אתם = '+L('<b>You</b>')+' · הוא = '+L('<b>He</b>')+' · היא = '+L('<b>She</b>'),'זה / זו (חפץ או חיה) = '+L('<b>It</b>')+' · אנחנו = '+L('<b>We</b>')+' · הם / הן = '+L('<b>They</b>'))},
 {id:'aan',n:'a / an',en:'a / an',ic:'🥚',page:'12',
  rule:R('מתחילה בתנועה '+L('a, e, i, o, u')+' כותבים <b>an</b>: '+L('an apple'),'כל מילה אחרת כותבים <b>a</b>: '+L('a cat'))},
 {id:'there',n:'there is / are',en:'there is / there are',ic:'📦',page:'15',
  rule:R('יש אחד: '+L('<b>There is</b> a cat')+' · יש כמה: '+L('<b>There are</b> two cats'),'שאלה: '+L('<b>Is there</b> …? / <b>Are there</b> …?')+' · שלילה: '+L("<b>There isn't</b> / <b>There aren't</b>"))},
 {id:'be',n:'am / is / are',en:'to be',ic:'😊',page:'21, 24, 31',
  rule:R(L('<b>I am</b> · <b>He / She / It is</b> · <b>We / You / They are</b>'),'שלילה מוסיפים <b>not</b>: '+L("is not = isn't · are not = aren't"),'שאלה: '+L('am / is / are')+' עוברים להתחלה: '+L('He is → <b>Is he</b> …?'))},
 {id:'have',n:'have / has',en:'have / has',ic:'🐱',page:'38',
  rule:R(L('<b>I / You / We / They have</b> · <b>He / She / It has</b>'),'יש לי = '+L('I have')+' · יש לו = '+L('He has')+' · יש לה = '+L('She has'),'יש לנו = '+L('We have')+' · יש להם / להן = '+L('They have'))}
];

/* ---------- יחיד ורבים ---------- */
const N=[
['cat','cats','s','🐱'],['dog','dogs','s','🐶'],['book','books','s','📕'],['apple','apples','s','🍎'],['ball','balls','s','⚽'],['car','cars','s','🚗'],['tree','trees','s','🌳'],['bird','birds','s','🐦'],['flower','flowers','s','🌸'],['egg','eggs','s','🥚'],['star','stars','s','⭐'],['pencil','pencils','s','✏️'],['girl','girls','s','👧'],['chair','chairs','s','🪑'],
['box','boxes','es','📦'],['fox','foxes','es','🦊'],['bus','buses','es','🚌'],['dress','dresses','es','👗'],['glass','glasses','es','🥛'],['watch','watches','es','⌚'],['dish','dishes','es','🍽️'],['brush','brushes','es','🖌️'],['peach','peaches','es','🍑'],['tomato','tomatoes','es','🍅'],['potato','potatoes','es','🥔'],['sandwich','sandwiches','es','🥪'],
['baby','babies','ies','👶'],['city','cities','ies','🏙️'],['party','parties','ies','🎉'],['story','stories','ies','📖'],['cherry','cherries','ies','🍒'],['puppy','puppies','ies','🐶'],['butterfly','butterflies','ies','🦋'],
['boy','boys','ys','👦'],['toy','toys','ys','🧸'],['key','keys','ys','🔑'],['day','days','ys','📅'],['monkey','monkeys','ys','🐵'],
['leaf','leaves','ves','🍃'],['wolf','wolves','ves','🐺'],['scarf','scarves','ves','🧣'],
['man','men','irr','👨'],['woman','women','irr','👩'],['child','children','irr','🧒'],['foot','feet','irr','🦶'],['tooth','teeth','irr','🦷'],['mouse','mice','irr','🐭'],['person','people','irr','🧑'],
['sheep','sheep','same','🐑'],['fish','fish','same','🐟']];
const PL_EX={s:'ברוב המילים מוסיפים <b>s</b> בסוף.',es:'מילה שנגמרת ב־<b>s, x, sh, ch</b> או <b>o</b> מקבלת <b>es</b>.',ies:'עיצור ואחריו <b>y</b>: מורידים את ה־y ומוסיפים <b>ies</b>.',ys:'תנועה (a, e, o) ואחריה <b>y</b>: רק מוסיפים <b>s</b>.',ves:'<b>f</b> בסוף המילה הופכת ל־<b>ves</b>.',irr:'מילה מיוחדת: את הרבים שלה זוכרים בעל פה.',same:'המילה הזאת לא משתנה ברבים: one sheep, two sheep.'};
const IRRW={men:['mans','mens'],women:['womans','womens'],children:['childs','childrens'],feet:['foots','feets'],teeth:['tooths','teeths'],mice:['mouses','mices'],people:['persons','peoples'],sheep:['sheeps','sheepes'],fish:['fishs','fishes']};
const plWrong=([w,p])=>shuf(uniq([...(IRRW[p]||[]),w+'s',w+'es',w.replace(/y$/,'ies'),w.replace(/f$/,'ves')]).filter(x=>x!==p&&x!==w)).slice(0,2);
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
function plural(){const n=pick(N),[w,p,k,e]=n,r=Math.random(),num=2+Math.floor(Math.random()*4);
 const ex=L(`<b>${w} → ${p}</b>`)+`<br>${PL_EX[k]}`;
 if(r<.6)return Q('plural','מה הרבים של המילה?',`one ${w} → ${NUMW[num]} ${B}`,p,plWrong(n),`one ${w}, ${NUMW[num]} ${p}`,ex,e?e+' → '+e.repeat(num):'');
 if(r<.82)return Q('plural','מה היחיד של המילה?',`${NUMW[num]} ${p} → one ${B}`,w,shuf(uniq([p,w+'s',k==='ies'?w.replace(/y$/,'ie'):'',p.replace(/s$/,'')].filter(Boolean))).filter(x=>x!==w).slice(0,2),`${NUMW[num]} ${p}, one ${w}`,ex,e);
 const sing=Math.random()<.5||k==='same',word=sing?w:p;
 if(k==='same')return Q('plural','המילה הזאת יכולה להיות גם יחיד וגם רבים. איך אומרים "שתי"?',`two ${B}`,p,[p+'s',p+'es'],`two ${p}`,ex,e);
 return Q('plural','יחיד או רבים?',word,sing?'יחיד':'רבים',[sing?'רבים':'יחיד'],word,`${sing?`<b>${w}</b> זה אחד.`:`<b>${p}</b> זה כמה (${w} → ${p}).`}<br>${PL_EX[k]}`,e?(sing?e:e+e):'');
}

/* ---------- כינויי גוף ---------- */
const PG={
 He:{l:['Dan','Tom','my dad','the boy','my brother','Grandpa','Mr. Cohen'],ex:'בן או איש אחד: <b>He</b> (הוא)',be:'is',tpl:'{N} is my friend. ___ is ten years old.'},
 She:{l:['Dana','Maya','my mom','the girl','my sister','Grandma','Mrs. Levi'],ex:'בת או אישה אחת: <b>She</b> (היא)',be:'is',tpl:'{N} is my friend. ___ is ten years old.'},
 It:{l:['the cat','the book','the ball','the table','the dog','the car','the tree'],ex:'חפץ אחד או חיה אחת: <b>It</b> (זה / זו)',be:'is',tpl:'Look at {n}. ___ is very big.'},
 We:{l:['Noa and I','my friend and I','my sister and I','Dan and I'],ex:'אני ועוד מישהו: <b>We</b> (אנחנו)',be:'are',tpl:'{N} are good friends. ___ are in class four.'},
 They:{l:['Dan and Tom','the girls','my friends','the books','the cats','Dana and Maya','the boys'],ex:'כמה אנשים, חיות או חפצים: <b>They</b> (הם / הן)',be:'are',tpl:'{N} are here. ___ are very nice.'},
 You:{l:['you and Tom','you and Dana'],ex:'אתה / את / אתם: <b>You</b>',be:'are',tpl:''}
};
const PRS=['I','You','He','She','It','We','They'];
const NEAR={He:['She','It','They'],She:['He','It','They'],It:['He','She','They'],We:['They','I','You'],They:['We','He','It'],You:['We','They','I'],I:['You','We','He']};
const PHE=[['אני','I'],['אַתָּה','You'],['אַתְּ','You'],['אתם','You'],['הוא','He'],['היא','She'],['אנחנו','We'],['הם','They'],['הן','They'],['זה / זו (חפץ או חיה)','It']];
const PHE_EX='אני = I · אתה / את / אתם = You · הוא = He · היא = She · זה / זו = It · אנחנו = We · הם / הן = They';
function pron(){const r=Math.random();
 if(r<.3){const [h,e]=pick(PHE);return Q('pron','איך אומרים באנגלית?',h,e,NEAR[e],e,PHE_EX)}
 const p=pick(r<.65?['He','She','It','We','They','You']:['He','She','It','We','They']),g=PG[p],n=pick(g.l),N1=n==='I'||/^[A-Z]/.test(n)?n:cap(n);
 if(r<.65)return Q('pron','איזו מילה מתאימה במקום?',`${N1} → ${B}`,p,NEAR[p],`${N1} → ${p}`,L(n)+` · ${g.ex}`);
 const s=g.tpl.replace('{N}',N1).replace('{n}',n);
 return Q('pron','השלימו את המילה החסרה',s,p,NEAR[p],s.replace(B,p),L(n)+` · ${g.ex}`);
}

/* ---------- a / an ---------- */
const AN=[['apple','🍎'],['egg','🥚'],['elephant','🐘'],['orange','🍊'],['umbrella','☂️'],['ice cream','🍦'],['owl','🦉'],['ant','🐜'],['eagle','🦅'],['octopus','🐙'],['onion','🧅'],['eye','👁️'],['arm','💪']];
const AA=[['cat','🐱'],['dog','🐶'],['ball','⚽'],['book','📕'],['banana','🍌'],['pen','🖊️'],['house','🏠'],['car','🚗'],['girl','👧'],['boy','👦'],['horse','🐴'],['zebra','🦓'],['lemon','🍋'],['tiger','🐯'],['kite','🪁'],['monkey','🐵'],['pizza','🍕'],['bike','🚲']];
const ADJ=['big','small','red','old','orange','ugly','yellow','angry','funny','happy'];
const anEx=w=>{const v=/^[aeiou]/i.test(w);return`<b>${w}</b> מתחילה ב־<b>${w[0]}</b>, ${v?'שהיא תנועה (a, e, i, o, u), ולכן כותבים <b>an</b>':'שהיא לא תנועה, ולכן כותבים <b>a</b>'}.`};
const TPL_A=['This is ___ {w}.','I have ___ {w}.','I can see ___ {w}.','There is ___ {w} here.','It is ___ {w}.'];
function aan(){const r=Math.random(),[w,e]=pick(Math.random()<.5?AN:AA),ar=art(w).split(' ')[0];
 if(r<.4)return Q('aan',L('a')+' או '+L('an')+'?',`${B} ${w}`,ar,[ar==='a'?'an':'a'],art(w),anEx(w),e);
 if(r<.75){const s=pick(TPL_A).replace('{w}',w);return Q('aan','השלימו '+L('a')+' או '+L('an'),s,ar,[ar==='a'?'an':'a'],s.replace(B,ar),anEx(w),e)}
 const adj=pick(ADJ),a2=art(adj).split(' ')[0];
 return Q('aan','שימו לב למילה שבאה מיד אחרי',`It is ${B} ${adj} ${w}.`,a2,[a2==='a'?'an':'a'],`It is ${a2} ${adj} ${w}.`,`מסתכלים על המילה שבאה <b>מיד אחרי</b> a / an. ${anEx(adj)}`,e);
}

/* ---------- there is / there are ---------- */
const TN=N.filter(n=>n[3]&&!['person','woman','man','lady','child','baby','day','city','party','story','foot','tooth'].includes(n[0]));
const PLC=['on the table','in the box','in the garden','in my bag','in the classroom','under the bed','in the park','on the shelf'];
const ONE='יש אחד (a / an), ולכן <b>There is</b>',MANY='יש יותר מאחד, ולכן <b>There are</b>';
function there(){const r=Math.random(),[w,p,,e]=pick(TN),pl=pick(PLC),n=Math.random()<.45?1:2+Math.floor(Math.random()*4),one=n===1,obj=one?art(w):`${NUMW[n]} ${p}`;
 if(r<.45){const s=`There ${B} ${obj} ${pl}.`,v=one?'is':'are';return Q('there',L('is')+' או '+L('are')+'?',s,v,[one?'are':'is'],s.replace(B,v),one?ONE:MANY,e.repeat(n))}
 if(r<.65){const s=`${B} ${one?art(w):'any '+p} ${pl}?`,v=one?'Is there':'Are there';return Q('there','איך שואלים?',s,v,[one?'Are there':'Is there','There is'],s.replace(B,v),'בשאלה הופכים את הסדר: There is → <b>Is there</b>? · There are → <b>Are there</b>?')}
 if(r<.82){const s=`There ${B} ${one?art(w):'any '+p} ${pl}.`,v=one?"isn't":"aren't";return Q('there','השלימו בשלילה (אין)',s,v,[one?"aren't":"isn't",'not'],s.replace(B,v),'There is not = <b>There isn\'t</b> · There are not = <b>There aren\'t</b>')}
 const yes=Math.random()<.5,qs=one?`Is there ${art(w)} ${pl}?`:`Are there any ${p} ${pl}?`,v=yes?(one?'is':'are'):(one?"isn't":"aren't");
 return Q('there','בחרו את התשובה הקצרה',`${qs} ${yes?'Yes':'No'}, there ${B}.`,v,shuf(['is','are',"isn't","aren't"].filter(x=>x!==v)).slice(0,3),`${qs} ${yes?'Yes':'No'}, there ${v}.`,`עונים באותה מילה כמו בשאלה: Is there → there <b>is</b> / <b>isn't</b> · Are there → there <b>are</b> / <b>aren't</b>`);
}

/* ---------- am / is / are ---------- */
const SB=[{s:'I',l:'I',k:'i'},{s:'You',l:'you',k:'p',a:'I',ak:'i'},{s:'He',l:'he',k:'3',a:'he'},{s:'She',l:'she',k:'3',a:'she'},{s:'It',l:'it',k:'3',a:'it'},{s:'We',l:'we',k:'p'},{s:'They',l:'they',k:'p',a:'they'},
 {s:'Dan',l:'Dan',k:'3',a:'he'},{s:'Dana',l:'Dana',k:'3',a:'she'},{s:'My mom',l:'my mom',k:'3',a:'she'},{s:'The dog',l:'the dog',k:'3',a:'it'},{s:'The kids',l:'the kids',k:'p',a:'they'},{s:'Noa and I',l:'Noa and I',k:'p'},{s:'My friends',l:'my friends',k:'p',a:'they'}];
const BEC=['happy','sad','tall','hungry','tired','at home','at school','in the garden','late','ready','cold','in class'];
const BE={i:'am','3':'is',p:'are'},NEG={i:"'m not",'3':"isn't",p:"aren't"};
const BE_RULE=L('I → <b>am</b>')+' · '+L('He / She / It → <b>is</b>')+' · '+L('We / You / They → <b>are</b>');
const who=x=>x.k==='i'?'I':x.k==='3'?(['He','She','It'].includes(x.s)?x.s:`${x.l} = he / she / it`):(['We','You','They'].includes(x.s)?x.s:`${x.l} = ${/and I$/.test(x.l)?'we':'they'}`);
function be(){const r=Math.random(),x=pick(SB),c=pick(BEC),v=BE[x.k],oth=['am','is','are'].filter(y=>y!==v);
 const ex=L(`<b>${who(x)}</b> → <b>${v}</b>`)+`<br>${BE_RULE}`;
 if(r<.35){const s=`${x.s} ${B} ${c}.`;return Q('be',L('am')+', '+L('is')+' או '+L('are')+'?',s,v,oth,s.replace(B,v),ex)}
 if(r<.5){const s=`${x.s} ${B} ${c}.`,nv=v+' not';return Q('be','השלימו בשלילה (לא)',s,nv,oth.map(y=>y+' not'),s.replace(B,nv),`${ex}<br>בשלילה מוסיפים <b>not</b>: is not = isn't, are not = aren't`)}
 if(r<.65){const s=`${B} ${x.l} ${c}?`,V=cap(v);return Q('be','איך שואלים?',s,V,oth.map(cap),s.replace(B,V),`${ex}<br>בשאלה, ${v} עובר להתחלה.`)}
 if(r<.75){const st=`${x.s} ${v} ${c}.`;
  if(Math.random()<.5)return Q('be',`איך שואלים? <span dir="ltr">${st}</span>`,'',`${cap(v)} ${x.l} ${c}?`,[`${x.s} ${v} ${c}?`,`${cap(pick(oth))} ${x.l} ${c}?`],`${cap(v)} ${x.l} ${c}?`,'בשאלה, am / is / are עוברים להתחלה, ובסוף שמים סימן שאלה.');
  return Q('be',`איך אומרים בשלילה? <span dir="ltr">${st}</span>`,'',`${x.s} ${v} not ${c}.`,[`${x.s} not ${v} ${c}.`,`${x.s} ${pick(oth)} not ${c}.`],`${x.s} ${v} not ${c}.`,'בשלילה, <b>not</b> בא <b>אחרי</b> am / is / are.')}
 const y=pick(SB.filter(z=>z.a)),yes=Math.random()<.5,qs=`${cap(BE[y.k])} ${y.l} ${c}?`,ak=y.ak||(y.a==='they'?'p':'3'),A=y.a==='I'?'I':y.a;
 const right=yes?`Yes, ${A} ${BE[ak]}.`:`No, ${A}${ak==='i'?"'m not":' '+NEG[ak]}.`;
 const wrong=['i','3','p'].filter(k=>k!==ak).map(k=>yes?`Yes, ${A} ${BE[k]}.`:`No, ${A} ${k==='i'?'am not':NEG[k]}.`);
 return Q('be','בחרו את התשובה הקצרה',qs,right,wrong,`${qs} ${right}`,`${y.l==='you'?'שואלים you ועונים I: '+L('Are you? → I am'):y.l===A?'עונים בעזרת '+L(A)+' ואותה מילה מהשאלה.':'במקום '+L(y.l)+' עונים '+L(A)+'.'}<br>${BE_RULE}`);
}

/* ---------- have / has ---------- */
const HS=SB.filter(x=>x.s!=='It');
const HAC=['a cat','a red bike','two brothers','a big house','a new bag','blue eyes','long hair','a pencil','many books','a dog','three sisters','a ball'];
const HAVE_RULE=L('I / You / We / They → <b>have</b>')+' · '+L('He / She / It → <b>has</b>');
const HH=[['יש לי','I','have'],['יש לך','You','have'],['יש לכם','You','have'],['יש לו','He','has'],['יש לה','She','has'],['יש לנו','We','have'],['יש להם','They','have'],['יש להן','They','have']];
const HO=[['חתול','a cat','🐱'],['כלב','a dog','🐶'],['אופניים','a bike','🚲'],['ספר','a book','📕'],['כדור','a ball','⚽'],['בית גדול','a big house','🏠'],['עיפרון','a pencil','✏️'],['שני אחים','two brothers','👦👦']];
const hv=p=>['He','She','It'].includes(p)?'has':'have';
function have(){const r=Math.random();
 if(r<.55){const x=pick(HS),c=pick(HAC),v=x.k==='3'?'has':'have',s=`${x.s} ${B} ${c}.`;
  return Q('have',L('have')+' או '+L('has')+'?',s,v,[v==='has'?'have':'has'],s.replace(B,v),L(`<b>${who(x)}</b> → <b>${v}</b>`)+`<br>${HAVE_RULE}`)}
 const [h,p,v]=pick(HH),[oh,oe,em]=pick(HO),o=pick(NEAR[p].filter(z=>z!=='I'||p!=='I'));
 const right=`${p} ${v} ${oe}.`,wrong=[`${p} ${v==='has'?'have':'has'} ${oe}.`,`${o} ${hv(o)} ${oe}.`];
 return Q('have',`איך אומרים באנגלית? <b>${h} ${oh}</b>`,'',right,wrong,right,`${h} = `+L(`<b>${p} ${v}</b>`)+`<br>${HAVE_RULE}`,em);
}

const GEN={plural,pron,aan,there,be,have};
function make(t){const id=t&&GEN[t]?t:pick(T).id;return GEN[id]()}
window.GRAM={T,make};
})();

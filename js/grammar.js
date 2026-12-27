/* חזרה למבחן באנגלית (Unit 1): מילים מרשימת 103 המילים + דקדוק, בסגנון המבחן לדוגמה.
   משותף למשחק "דקדוק באנגלית" ולדף העבודה.
   GRAM.make(topic, mode) מחזיר שאלת בחירה: {t, ins, pic, s, opts, a, full, ex}  (___ מסמן את המקום החסר, a הוא המיקום של התשובה הנכונה)
   GRAM.ws.match(n) / bank(n) / halves(n) / build(n) מחזירים תרגילים לדף העבודה, ו־GRAM.build1() משפט אחד למשחק "בונים משפט". */
(function(){
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const uniq=a=>[...new Set(a)];
const L=x=>`<span dir="ltr">${x}</span>`;
const R=(...l)=>l.join('<br>');
const B='___';
const VOW=/^[aeiou]/i;
const art=w=>(VOW.test(w)?'an ':'a ')+w;
const Q=(t,ins,s,right,wrong,full,ex,pic='')=>({t,ins,pic,s,opts:uniq([right,...wrong.filter(w=>w!==right)]),a:0,full,ex});

/* ---------- 103 המילים (מקור אחד לאתר ולדף העבודה) ---------- */
const W103=`1|a hundred|מאה
1|a lot of|הרבה
1|age|גיל
1|also|גם
1|always|תמיד
1|April|אפריל
1|at night|בלילה
1|August|אוגוסט
1|beautiful|יפה / יפהפה
1|because|בגלל / כי
1|begin|להתחיל
1|best|הכי טוב
1|better|טוב יותר
1|birthday|יום הולדת
1|break|לשבור / הפסקה
1|but|אבל
1|call|לקרוא / להתקשר
1|closed|סגור
1|blanket|שמיכה
1|brush|מברשת / להבריש
1|chess|שחמט
2|cry|לבכות
2|December|דצמבר
2|different|שונה
2|eighteen|שמונה עשרה (18)
2|eighty|שמונים (80)
2|every|כל
2|fast|מהיר / מהר
2|February|פברואר
2|fifteen|חמישה עשר (15)
2|fifty|חמישים (50)
2|find|למצוא
2|first|ראשון / קודם
2|flower|פרח
2|for|בשביל / עבור / למשך
2|forty|ארבעים (40)
2|fourteen|ארבעה עשר (14)
2|give|לתת
2|hard|קשה
2|choose|לבחור
2|hobby|תחביב
2|information|מידע
3|help|לעזור / עזרה
3|I'm sorry.|אני מצטער/ת. / סליחה
3|idea|רעיון
3|if|אם
3|important|חשוב
3|into|לתוך
3|January|ינואר
3|July|יולי
3|June|יוני
3|kid|ילד / ילדה
3|learn|ללמוד
3|like|לאהוב / כמו
3|March|מרץ
3|May|מאי
3|money|כסף
3|month|חודש
3|more|יותר / עוד
3|near|קרוב / ליד
3|look for|לחפש
3|pool|בריכה
3|race|מרוץ / להתחרות
4|next|הבא / הבאה
4|nice|נחמד / נעים
4|nineteen|תשעה עשר (19)
4|ninety|תשעים (90)
4|November|נובמבר
4|now|עכשיו
4|October|אוקטובר
4|old|זקן / ישן / בן (בגיל)
4|other|אחר / אחרת
4|people|אנשים
4|perhaps|אולי
4|put|לשים / להניח
4|road|כביש / דרך
4|September|ספטמבר
4|seventeen|שבעה עשר (17)
4|seventy|שבעים (70)
4|sick|חולה
4|sixteen|שישה עשר (16)
4|secret|סוד / סודי
4|take care of|לטפל ב־ / לדאוג ל־
4|team|קבוצה / צוות
5|sixty|שישים (60)
5|special|מיוחד
5|tell a story|לספר סיפור
5|the same|אותו הדבר / זהה
5|their|שלהם / שלהן
5|thirteen|שלושה עשר (13)
5|thirty|שלושים (30)
5|time|זמן / פעם
5|together|ביחד / יחד
5|too|גם / יותר מדי
5|twenty|עשרים (20)
5|use|להשתמש
5|wait|לחכות / להמתין
5|wash|לשטוף / לרחוץ
5|with|עם
5|year|שנה
5|young|צעיר
5|toy|צעצוע
5|win|לנצח`;
const WORDS=W103.split('\n').map(l=>{const [c,en,he]=l.split('|');return{col:+c,en,he}});

/* משפט לכל מילה: [מילה, סוג, משפט]. סוג: n שם עצם, v פועל, a תואר, m חודש, d מספר, x אחר */
const VS=[
['a hundred','d','There are ___ flowers at the park.'],['a lot of','x','There are ___ people at the pool.'],['age','n','My ___ is ten. I am ten years old.'],
['also','x','I like chess. I ___ like tennis.'],['always','x','I ___ brush my teeth at night.'],['April','m','___ comes after March.'],
['at night','x','I go to bed ___.'],['August','m','___ comes after July.'],['beautiful','a','Look at the flowers! They are ___.'],
['because','x','I am happy ___ it is my birthday.'],['begin','v','The race will ___ now. Ready, go!'],['best','a','Dana is my ___ friend.'],
['birthday','n','Happy ___! You are ten today.'],['break','n','We play outside in the ___ at school.'],['but','x','I like chess, ___ I don\'t like tennis.'],
['call','v','Please ___ me on the phone.'],['closed','a','The pool is ___. We can\'t swim today.'],['blanket','n','It is cold. Put a ___ on the bed.'],
['brush','n','I need a ___ for my hair.'],['chess','n','My dad and I play ___ together.'],['cry','v','Don\'t ___. Everything is OK.'],
['December','m','___ is the last month of the year.'],['different','a','A cat and a dog are ___.'],['eighteen','d','Ten and eight is ___.'],
['eighty','d','My grandmother is ___ years old.'],['every','x','I go to school ___ day.'],['fast','a','The dog runs very ___.'],
['February','m','___ is the second month of the year.'],['fifteen','d','Ten and five is ___.'],['fifty','d','Forty and ten is ___.'],
['find','v','I can\'t ___ my toy. Where is it?'],['first','a','January is the ___ month of the year.'],['flower','n','A rose is a ___.'],
['for','x','This toy is ___ you. Happy birthday!'],['forty','d','Twenty and twenty is ___.'],['fourteen','d','Seven and seven is ___.'],
['give','v','Please ___ me the ball.'],['hard','a','This test is not easy. It is ___.'],['choose','v','There are a lot of toys. You can ___ one.'],
['hobby','n','Tom plays tennis. It is his ___.'],['information','n','I need ___ about the race.'],['help','v','Can you ___ me, please?'],
['idea','n','I have a good ___!'],['if','x','You can come with us ___ you want.'],['important','a','It is ___ to take care of your pet.'],
['into','x','The kids jump ___ the pool.'],['January','m','___ is the first month of the year.'],['June','m','___ comes after May.'],
['kid','n','I am five years old. I am a ___.'],['learn','v','At school we ___ English.'],['like','v','I ___ ice cream. It is very good.'],
['March','m','___ comes after February.'],['May','m','___ comes after April.'],['money','n','I want a new toy, but I have no ___.'],
['month','n','May is a ___. A year has twelve of them.'],['more','x','I am hungry. Can I have ___ cake, please?'],['near','x','The school is ___ my house. I can walk there.'],
['look for','v','Please help me ___ my brush.'],['pool','n','We swim in the ___.'],['race','n','Tom is fast. He wins the ___.'],
['next','a','See you ___ week!'],['nice','a','My teacher is very ___.'],['nineteen','d','Ten and nine is ___.'],
['ninety','d','Fifty and forty is ___.'],['November','m','___ comes after October.'],['now','x','It is late. Go to bed ___!'],
['October','m','___ comes after September.'],['old','a','My grandfather is eighty. He is ___.'],['other','a','This toy is broken. I want the ___ toy.'],
['people','n','There are a lot of ___ in the park.'],['perhaps','x','___ it will rain today. I don\'t know.'],['put','v','Please ___ the book on the desk.'],
['road','n','Don\'t play near the ___. There are cars!'],['September','m','___ comes after August.'],['seventeen','d','Ten and seven is ___.'],
['seventy','d','Thirty and forty is ___.'],['sick','a','I am ___. I can\'t go to school today.'],['sixteen','d','Eight and eight is ___.'],
['secret','n','Don\'t tell anyone! It is a ___.'],['take care of','v','A good kid helps to ___ the dog.'],['team','n','We play together. We are a ___.'],
['sixty','d','Thirty and thirty is ___.'],['special','a','Liz has a ___ hobby.'],['tell a story','v','At night, Mom likes to ___.'],
['thirteen','d','Ten and three is ___.'],['thirty','d','Ten and twenty is ___.'],['time','n','What ___ is it? It is eight o\'clock.'],
['together','x','Dana and I play ___.'],['too','x','I like pizza. My brother likes pizza ___.'],['twenty','d','Ten and ten is ___.'],
['use','v','I ___ a brush for my hair.'],['wait','v','Please ___ for me. I am coming!'],['wash','v','___ your hands before you eat.'],
['with','x','I go to the pool ___ my friends.'],['year','n','A ___ has twelve months.'],['young','a','The baby is ___. He is one year old.'],
['toy','n','My little brother plays with his ___.'],['win','v','Our team is very good. We always ___.']];
const HE=Object.fromEntries(WORDS.map(w=>[w.en,w.he]));
const fill=(s,w)=>{const f=s.replace(B,w);return f[0].toUpperCase()+f.slice(1)};
/* מסיחים מסוג אחר, כדי שתהיה רק תשובה אחת נכונה */
const vsOthers=(pos,not,k)=>shuf(VS.filter(v=>v[1]!==pos&&!not.includes(v[0]))).slice(0,k);
function vocab(mode){
 const r=Math.random();
 if(mode==='mean'||(!mode&&r<.45)){const w=pick(WORDS),en=Math.random()<.6;
  const oth=shuf(WORDS.filter(x=>x.en!==w.en)).slice(0,3);
  if(en)return Q('vocab','מה הפירוש של המילה?',w.en,w.he,oth.map(x=>x.he),w.en,`<b dir="ltr">${w.en}</b> = ${w.he}`);
  return Q('vocab',`איך אומרים באנגלית: <b>${w.he}</b>?`,'',w.en,oth.map(x=>x.en),w.en,`${w.he} = <b dir="ltr">${w.en}</b>`)}
 const [w,pos,s]=pick(VS),oth=vsOthers(pos,[w],3).map(v=>v[0]);
 return Q('vocab','השלימו את המשפט במילה המתאימה',s,w,oth,fill(s,w),`<b dir="ltr">${w}</b> = ${HE[w]}`);
}

/* ---------- יחיד ורבים: קודם מילים מהרשימה ---------- */
const N=[
['flower','flowers','s','🌸'],['birthday','birthdays','ys','🎂'],['blanket','blankets','s','🛏️'],['idea','ideas','s','💡'],['kid','kids','s','🧒'],['month','months','s','📅'],['pool','pools','s','🏊'],['race','races','s','🏁'],['road','roads','s','🛣️'],['secret','secrets','s','🤫'],['team','teams','s','⚽'],['toy','toys','ys','🧸'],['year','years','s','📅'],['break','breaks','s','🔔'],
['brush','brushes','es','🖌️'],['hobby','hobbies','ies','🎨'],['person','people','irr','🧑'],
['box','boxes','es','📦'],['bus','buses','es','🚌'],['watch','watches','es','⌚'],['dress','dresses','es','👗'],['tomato','tomatoes','es','🍅'],['baby','babies','ies','👶'],['party','parties','ies','🎉'],['day','days','ys','☀️'],
['child','children','irr','🧒'],['man','men','irr','👨'],['woman','women','irr','👩'],['foot','feet','irr','🦶'],['tooth','teeth','irr','🦷'],['mouse','mice','irr','🐭'],['sheep','sheep','same','🐑'],['fish','fish','same','🐟']];
const PL_EX={s:'ברוב המילים מוסיפים <b>s</b> בסוף.',es:'מילה שנגמרת ב־'+L('<b>s, x, sh, ch</b>')+' או <b>o</b> מקבלת <b>es</b>.',ies:'עיצור ואחריו <b>y</b>: מורידים את ה־y ומוסיפים <b>ies</b>.',ys:'תנועה ('+L('a, e, o')+') ואחריה <b>y</b>: רק מוסיפים <b>s</b>.',irr:'מילה מיוחדת: את הרבים שלה זוכרים בעל פה.'};
const SAME_HE={sheep:'שתי כבשים',fish:'שני דגים'};
const IRRW={men:['mans','mens'],women:['womans','womens'],children:['childs','childrens'],feet:['foots','feets'],teeth:['tooths','teeths'],mice:['mouses','mices'],people:['persons','peoples'],sheep:['sheeps','sheepes'],fish:['fishs','fishis']};
const plWrong=([w,p])=>shuf(uniq([...(IRRW[p]||[]),w+'s',w+'es',w.replace(/y$/,'ies')]).filter(x=>x!==p&&x!==w&&x!=='fishes')).slice(0,2);
const HAVEOK=['flower','blanket','idea','toy','brush','secret','box','watch','dress','tomato'];
const NUMW=['zero','one','two','three','four','five','six'];
const BIGN=['thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety','a hundred'];
function plural(){const n=pick(Math.random()<.65?N.slice(0,17):N),[w,p,k,e]=n,r=Math.random(),num=2+Math.floor(Math.random()*4);
 const ex=k==='same'?`${L(`<b>one ${w}, two ${p}</b>`)}<br>המילה ${L(w)} לא משתנה ברבים. זוכרים אותה בעל פה.`:L(`<b>${w} → ${p}</b>`)+`<br>${PL_EX[k]}`;
 if(r<.45)return Q('plural','מה הרבים של המילה?',`one ${w} → ${NUMW[num]} ${B}`,p,plWrong(n),`one ${w}, ${NUMW[num]} ${p}`,ex,e?e+' → '+e.repeat(num):'');
 if(r<.65&&HAVEOK.includes(w)){const bn=pick(BIGN.slice(0,15)),s=`I have ${bn} ${B}.`;return Q('plural','השלימו את המילה ברבים',s,p,uniq([w,...plWrong(n)]),s.replace(B,p),ex,e)}
 if(r<.82)return Q('plural','מה היחיד של המילה?',`${NUMW[num]} ${p} → one ${B}`,w,shuf(uniq([p,w+'s',k==='ies'?w.replace(/y$/,'ie'):'',p.replace(/s$/,'')].filter(Boolean))).filter(x=>x!==w).slice(0,2),`${NUMW[num]} ${p}, one ${w}`,ex,e);
 if(k==='same')return Q('plural',`איך אומרים "${SAME_HE[w]}"?`,`two ${B}`,p,IRRW[p],`two ${p}`,ex,e);
 const sing=Math.random()<.5,word=sing?w:p;
 return Q('plural','יחיד או רבים?',word,sing?'יחיד':'רבים',[sing?'רבים':'יחיד'],word,`${sing?L(`<b>${w}</b>`)+' זה אחד, ברבים: '+L(`<b>${p}</b>`)+'.':L(`<b>${p}</b>`)+' זה כמה, ביחיד: '+L(`<b>${w}</b>`)+'.'}<br>${k==='same'?`המילה ${L(w)} נראית אותו דבר ביחיד וברבים.`:PL_EX[k]}`,e?(sing?e:e+e):'');
}

/* ---------- כינויי גוף ---------- */
const PG={
 He:{l:['David','Tom','Dad','my brother','my grandfather','the boy'],ex:'בן או איש אחד: <b>He</b> (הוא)',tpl:'{N} is sick. ___ can\'t come to school.'},
 She:{l:['Liz','Dina','Ravit','Mom','my grandmother','Sapir','the girl'],ex:'בת או אישה אחת: <b>She</b> (היא)',tpl:'{N} is my friend. ___ is very nice.'},
 It:{l:['the toy','the pool','the blanket','the brush','the road','the flower','the dog'],ex:'חפץ אחד או חיה אחת: <b>It</b> (זה / זו)',tpl:'Look at {n}. ___ is beautiful.'},
 We:{l:['my brother and I','Dana and I','my friend and I'],ex:'אני ועוד מישהו: <b>We</b> (אנחנו)',tpl:'{N} are a team. ___ always win.'},
 They:{l:['the kids','the people','Dana and Sapir','my parents','the flowers','the toys'],ex:'כמה אנשים, חיות או חפצים: <b>They</b> (הם / הן)',tpl:'{N} are at the park. ___ are together.'},
 You:{l:['you and Tom','you and Liz'],ex:'אתה / את / אתם: <b>You</b>',tpl:''}
};
const NEAR={He:['She','It','They'],She:['He','It','They'],It:['He','She','They'],We:['They','I','You'],They:['We','He','It'],You:['We','They','I'],I:['You','We','He']};
const PHE=[['אני','I'],['אַתָּה','You'],['אַתְּ','You'],['אתם','You'],['הוא','He'],['היא','She'],['אנחנו','We'],['הם','They'],['הן','They'],['זה / זו (חפץ או חיה)','It']];
const PHE_EX='אני = '+L('I')+' · אתה / את / אתם = '+L('You')+' · הוא = '+L('He')+' · היא = '+L('She')+'<br>זה / זו = '+L('It')+' · אנחנו = '+L('We')+' · הם / הן = '+L('They');
function pron(){const r=Math.random();
 if(r<.25){const [h,e]=pick(PHE);return Q('pron','איך אומרים באנגלית?',h,e,NEAR[e],e,`<b>${h}</b> = `+L(`<b>${e}</b>`)+`<br>${PHE_EX}`)}
 const p=pick(r<.55?['He','She','It','We','They','You']:['He','She','It','We','They']),g=PG[p],n=pick(g.l),N1=cap(n);
 if(r<.55)return Q('pron','איזו מילה מתאימה במקום?',`${N1} → ${B}`,p,NEAR[p],`${N1} → ${p}`,L(`<b>${N1} → ${p}</b>`)+`<br>${g.ex}`);
 const s=g.tpl.replace('{N}',N1).replace('{n}',n);
 return Q('pron','השלימו את המילה החסרה',s,p,NEAR[p],s.replace(B,p),`במקום ${L(n)} אומרים ${L(`<b>${p}</b>`)}.<br>${g.ex}`);
}

/* ---------- a / an: הרבה מילים מהרשימה, והתואר קובע ---------- */
const AN=[['idea','💡'],['apple','🍎'],['egg','🥚'],['elephant','🐘'],['umbrella','☂️'],['owl','🦉'],['orange','🍊']];
const AA=[['toy','🧸'],['kid','🧒'],['blanket','🛏️'],['brush','🖌️'],['flower','🌸'],['hobby','🎨'],['pool','🏊'],['race','🏁'],['road','🛣️'],['secret','🤫'],['team','⚽'],['birthday','🎂'],['month','📅'],['year','📅'],['cat','🐱'],['dog','🐶']];
const ADJ=[['old',['toy','blanket','road','brush']],['important',['idea','race','secret']],['nice',['idea','toy','pool']],['special',['toy','birthday','hobby']],['different',['idea','hobby']],['beautiful',['flower','blanket']],['young',['kid','team']],['good',['idea','team']],['fast',['team','race']],['hard',['race','month']],['ugly',['toy','blanket']],['orange',['flower','toy']]];
const anEx=w=>`${L('<b>'+w+'</b>')} מתחילה ב־${L('<b>'+w[0]+'</b>')}, ${VOW.test(w)?'שהיא תנועה, ולכן כותבים <b>an</b>':'שהיא לא תנועה, ולכן כותבים <b>a</b>'}.`;
const TPL_A=['This is ___ {w}.','I have ___ {w}.','Liz has ___ {w}.','There is ___ {w} here.','It is ___ {w}.'];
const LA=L('a')+' או '+L('an')+'?';
function aan(){const r=Math.random();
 if(r<.5){const [w,e]=pick(Math.random()<.4?AN:AA),ar=art(w).split(' ')[0],s=r<.2?`${B} ${w}`:pick(['road','pool','month','year','team','race','birthday','elephant'].includes(w)?TPL_A.filter(t=>/^(This|It|There)/.test(t)):TPL_A).replace('{w}',w);
  return Q('aan',LA,s,ar,[ar==='a'?'an':'a'],fill(s,ar),anEx(w),e)}
 const [adj,ns]=pick(ADJ),w=pick(ns),a2=art(adj).split(' ')[0],e=(AA.concat(AN).find(x=>x[0]===w)||[])[1]||'';
 const s=pick(['It is ___ {a} {w}.','I have ___ {a} {w}.','This is ___ {a} {w}.','Mom has ___ {a} {w}.']).replace('{a}',adj).replace('{w}',w);
 return Q('aan','שימו לב למילה שבאה מיד אחרי',s,a2,[a2==='a'?'an':'a'],fill(s,a2),`מסתכלים על המילה שבאה <b>מיד אחרי</b> ${L('a / an')}: כאן זה ${L('<b>'+adj+'</b>')} ולא ${L(w)}.<br>${anEx(adj)}`,e);
}

/* ---------- there is / there are ---------- */
const IN=['in my room','on the bed','on the desk','in the box'],OUT=['at the park','in the garden','near the road','near the pool'];
const TN=[['flower','flowers','🌸',OUT.concat(['in my room'])],['toy','toys','🧸',IN],['blanket','blankets','🛏️',['on the bed','in my room','in the box']],['brush','brushes','🖌️',IN],['kid','kids','🧒',['in the pool','at the park','in the garden','in my room']],['pool','pools','🏊',['at the park','near my house','in the garden']],['team','teams','⚽',['at the park','at school']],['road','roads','🛣️',['near my house','near the school','near the park']],['ball','balls','⚽',IN.concat(['in the pool','in the garden'])],['book','books','📕',IN]];
const ONE=o=>`יש אחד (${L(o)}), ולכן ${L('<b>There is</b>')}`,MANY=o=>`יש יותר מאחד (${L(o)}), ולכן ${L('<b>There are</b>')}`;
function there(){const r=Math.random(),[w,p,e,pls]=pick(TN),pl=pick(pls),one=Math.random()<.45,big=Math.random()<.5,
 n=2+Math.floor(Math.random()*4),num=big?pick(BIGN):NUMW[n],obj=one?art(w):(Math.random()<.2?'a lot of '+p:`${num} ${p}`);
 if(r<.45){const s=`There ${B} ${obj} ${pl}.`,v=one?'is':'are';return Q('there',L('is')+' או '+L('are')+'?',s,v,[one?'are':'is'],s.replace(B,v),one?ONE(obj):MANY(obj),one?e:e.repeat(big?5:n))}
 if(r<.62){const s=`${B} ${one?art(w):'any '+p} ${pl}?`,v=one?'Is there':'Are there';return Q('there','איך שואלים?',s,v,[one?'Are there':'Is there','There is'],s.replace(B,v),(one?`יש אחד (${L(art(w))}), ולכן ${L('<b>Is there</b>')}`:`יש כמה (${L(p)}), ולכן ${L('<b>Are there</b>')}`)+`<br>בשאלה הופכים את הסדר: ${L('There is')} נהיה ${L('Is there')}, ו־${L('There are')} נהיה ${L('Are there')}.`)}
 if(r<.8){const s=`There ${B} ${one?art(w):'any '+p} ${pl}.`,v=one?"isn't":"aren't";return Q('there','השלימו בשלילה (אין)',s,v,[one?"aren't":"isn't",'not'],s.replace(B,v),(one?`יש אחד (${L(art(w))}), ולכן ${L("There <b>isn't</b>")}`:`יש כמה (${L(p)}), ולכן ${L("There <b>aren't</b>")}`)+`<br>${L("isn't = is not")} · ${L("aren't = are not")}`)}
 const yes=Math.random()<.5,qs=one?`Is there ${art(w)} ${pl}?`:`Are there any ${p} ${pl}?`,v=yes?(one?'is':'are'):(one?"isn't":"aren't");
 return Q('there','בחרו את התשובה הקצרה',`${qs} ${yes?'Yes':'No'}, there ${B}.`,v,shuf(['is','are',"isn't","aren't"].filter(x=>x!==v)).slice(0,3),`${qs} ${yes?'Yes':'No'}, there ${v}.`,`השאלה מתחילה ב־${L(one?'Is there':'Are there')}, ולכן עונים ${L(one?"there <b>is</b> / there <b>isn't</b>":"there <b>are</b> / there <b>aren't</b>")}.<br>${yes?'Yes':'No'} = ${yes?'כן, יש':'לא, אין'}.`);
}

/* ---------- am / is / are (כמו במבחן: משלימים, am not / isn't / aren't, Am / Is / Are) ---------- */
/* k: i = I, 3 = הוא/היא/זה, p = רבים.  h: אדם (p) או דבר (t) */
const SB=[{s:'I',l:'I',k:'i',h:'p'},{s:'You',l:'you',k:'p',h:'p',a:'I',ak:'i'},{s:'He',l:'he',k:'3',h:'p',a:'he'},{s:'She',l:'she',k:'3',h:'p',a:'she'},{s:'We',l:'we',k:'p',h:'p'},{s:'They',l:'they',k:'p',h:'p',a:'they'},
 {s:'Dad',l:'Dad',k:'3',h:'p',a:'he'},{s:'Mom',l:'Mom',k:'3',h:'p',a:'she'},{s:'Dina',l:'Dina',k:'3',h:'p',a:'she'},{s:'David',l:'David',k:'3',h:'p',a:'he'},{s:'My grandmother',l:'your grandmother',k:'3',h:'p',a:'she'},
 {s:'Dana and Sapir',l:'Dana and Sapir',k:'p',h:'p',a:'they'},{s:'The kids',l:'the kids',k:'p',h:'p',a:'they'},{s:'My parents',l:'your parents',k:'p',h:'p',a:'they'},{s:'The people',l:'the people',k:'p',h:'p',a:'they'},
 {s:'My book',l:'your book',k:'3',h:'t',a:'it'},{s:'The door',l:'the door',k:'3',h:'t',a:'it'},{s:'The pool',l:'the pool',k:'3',h:'t',a:'it'},{s:'The toys',l:'the toys',k:'p',h:'t',a:'they'},{s:'The flowers',l:'the flowers',k:'p',h:'t',a:'they'}];
const CP=['sick','young','old','nice','fast','at the park','at home now','at work','near the pool','at school','fifteen years old','eighty years old'];
const CT=['old','closed','different','special','important','beautiful','on the desk','near the road','in my room','closed now'];
const CPL=['together','the same','friends','a team'];
const BE={i:'am','3':'is',p:'are'},NEG={i:'am not','3':"isn't",p:"aren't"},SNEG={i:"'m not",'3':"isn't",p:"aren't"};
const BE_RULE=L('I → <b>am</b>')+' · '+L('He / She / It → <b>is</b>')+' · '+L('We / You / They → <b>are</b>');
const NEG_RULE=L("I <b>am not</b>")+' · '+L("He / She / It <b>isn't</b>")+' · '+L("We / You / They <b>aren't</b>");
const who=(x,nm=x.s)=>x.k==='i'?'I':['He','She','It','We','You','They'].includes(nm)?nm:`${nm} = ${cap(x.a||'they')}`;
const comp=x=>pick(x.h==='t'?CT:x.k==='p'&&Math.random()<.3?CPL:CP);
function be(mode){const x=pick(SB),c=comp(x),v=BE[x.k],r=Math.random();
 const ex=L(`<b>${who(x)}</b> → <b>${v}</b>`)+`<br>${BE_RULE}`;
 const m=mode||(r<.35?'fill':r<.55?'neg':r<.72?'q':r<.86?'short':'form');
 if(m==='fill'){const s=`${x.s} ${B} ${c}.`;return Q('be',L('am')+', '+L('is')+' או '+L('are')+'?',s,v,['am','is','are'].filter(y=>y!==v),s.replace(B,v),ex)}
 if(m==='neg'){const s=`${x.s} ${B} ${c}.`,nv=NEG[x.k];return Q('be','בחרו את התשובה הנכונה (שלילה)',s,nv,Object.values(NEG).filter(y=>y!==nv),s.replace(B,nv),L(`<b>${who(x)}</b> → <b>${nv}</b>`)+`<br>${NEG_RULE}`)}
 if(m==='q'){const y=x.s==='I'?pick(SB.slice(1)):x,yc=comp(y),s=`${B} ${y.l} ${yc}?`,V=cap(BE[y.k]);
  return Q('be','בחרו את התשובה הנכונה (שאלה)',s,V,['Am','Is','Are'].filter(z=>z!==V),s.replace(B,V),L(`<b>${who(y,cap(y.l))}</b> → <b>${V}</b>`)+`<br>בשאלה, ${L('am / is / are')} באים בהתחלה.`)}
 if(m==='form'){const st=`${x.s} ${v} ${c}.`,oth=['am','is','are'].filter(y=>y!==v);
  if(Math.random()<.5){const y=x.s==='I'?SB[2]:x,yv=BE[y.k],yst=`${y.s} ${yv} ${c}.`;return Q('be',`איך שואלים? <span dir="ltr">${yst}</span>`,'',`${cap(yv)} ${y.l} ${c}?`,[`${y.s} ${yv} ${c}?`,`${cap(pick(['am','is','are'].filter(z=>z!==yv)))} ${y.l} ${c}?`],`${cap(yv)} ${y.l} ${c}?`,'בשאלה, '+L('am / is / are')+' עוברים להתחלה, ובסוף שמים סימן שאלה.<br>'+L(`<b>${who(y)}</b> → <b>${cap(yv)}</b>`))}
  return Q('be',`איך אומרים בשלילה? <span dir="ltr">${st}</span>`,'',`${x.s} ${NEG[x.k]} ${c}.`,[`${x.s} not ${v} ${c}.`,`${x.s} ${NEG[pick(['i','3','p'].filter(k=>k!==x.k))]} ${c}.`],`${x.s} ${NEG[x.k]} ${c}.`,L(`<b>${who(x)}</b> → <b>${NEG[x.k]}</b>`)+'<br>בשלילה, '+L('<b>not</b>')+' בא <b>אחרי</b> '+L('am / is / are')+'.<br>'+NEG_RULE)}
 const y=pick(SB.filter(z=>z.a)),yes=Math.random()<.5,qs=`${cap(BE[y.k])} ${y.l} ${comp(y)}?`,ak=y.ak||(y.a==='they'?'p':'3'),A=y.a;
 const right=yes?`Yes, ${A} ${BE[ak]}.`:`No, ${A}${ak==='i'?"'m not":' '+SNEG[ak]}.`;
 const wrong=['i','3','p'].filter(k=>k!==ak).map(k=>yes?`Yes, ${A} ${BE[k]}.`:`No, ${A} ${k==='i'?'am not':SNEG[k]}.`);
 return Q('be','בחרו את התשובה הקצרה',qs,right,wrong,`${qs} ${right}`,`${y.l==='you'?'שואלים you ועונים I: '+L('Are you…? → Yes, I am.'):'במקום '+L(y.l)+' עונים '+L(A)+'.'}<br>${BE_RULE}`);
}

/* ---------- have / has (כמו במבחן) ---------- */
const HS=[{s:'I',k:'i'},{s:'You',k:'p'},{s:'We',k:'p'},{s:'They',k:'p'},{s:'He',k:'3'},{s:'She',k:'3'},{s:'Ravit',k:'3'},{s:'Mom',k:'3'},{s:'Dad',k:'3'},{s:'Liz',k:'3'},{s:'Tom',k:'3'},{s:'My brother',k:'3'},{s:'My grandmother',k:'3'},
 {s:'The people',k:'p'},{s:'The kids',k:'p'},{s:'My parents',k:'p'},{s:'Dana and Sapir',k:'p'},{s:'The team',k:'3'}];
const HAC=['a good idea','a beautiful blanket','a lot of money','a special toy','a secret','a new brush','a special hobby','a lot of flowers','a pool','a lot of information','a different idea','a lot of toys','a new ball','a nice house'];
const HAVE_RULE=L('I / You / We / They → <b>have</b>')+' · '+L('He / She / It → <b>has</b>');
const HH=[['יש לי','I','have'],['יש לך','You','have'],['יש לכם','You','have'],['יש לו','He','has'],['יש לה','She','has'],['יש לנו','We','have'],['יש להם','They','have'],['יש להן','They','have']];
const HO=[['סוד','a secret','🤫'],['רעיון טוב','a good idea','💡'],['שמיכה יפה','a beautiful blanket','🛏️'],['תחביב','a hobby','🎨'],['הרבה כסף','a lot of money','💰'],['צעצוע מיוחד','a special toy','🧸'],['מברשת','a brush','🖌️'],['בריכה','a pool','🏊'],['הרבה פרחים','a lot of flowers','💐']];
const HA={Ravit:'She',Mom:'She',Liz:'She','My grandmother':'She',Dad:'He',Tom:'He','My brother':'He','The team':'It'};
const hwho=x=>['I','You','We','They','He','She'].includes(x.s)?x.s:`${x.s} = ${HA[x.s]||'They'}`;
const hv=p=>['He','She','It'].includes(p)?'has':'have';
function have(mode){
 if(mode==='fill'||Math.random()<.6){const x=pick(HS),c=pick(HAC),v=x.k==='3'?'has':'have',s=`${x.s} ${B} ${c}.`;
  return Q('have',L('have')+' או '+L('has')+'?',s,v,[v==='has'?'have':'has'],s.replace(B,v),L(`<b>${hwho(x)}</b> → <b>${v}</b>`)+`<br>${HAVE_RULE}`)}
 const [h,p,v]=pick(HH),[oh,oe,em]=pick(HO),o=pick(NEAR[p]);
 const right=`${p} ${v} ${oe}.`;
 return Q('have',`איך אומרים באנגלית? <b>${h} ${oh}</b>`,'',right,[`${p} ${v==='has'?'have':'has'} ${oe}.`,`${o} ${hv(o)} ${oe}.`],right,`${h} = `+L(`<b>${p} ${v}</b>`)+`<br>${HAVE_RULE}`,em);
}

/* ---------- קריאה: מחברים חצאי משפטים (Match A to B) ---------- */
const HALF=[["David's birthday is","in September."],['There are a hundred flowers','at the park.'],['Please help me look for','my brush.'],['It is important to take care of','your pet.'],['Liz has a special','hobby.'],
 ['I go to bed','at night.'],['My grandmother is','eighty years old.'],['We swim together','in the pool.'],['Please wash','your hands.'],['Dana is my','best friend.'],["I can't find",'my toy.'],['Our team wants to','win the race.'],
 ['A year has','twelve months.'],['January is the first','month of the year.'],['At night, Mom likes to','tell a story.'],['The pool is closed','because it is cold.'],['Put the blanket','on the bed.'],['Please wait','for me.'],
 ['The kids learn','English at school.'],['I have a good','idea!'],['My dad and I play','chess together.'],['The kids are with','their mom.'],['The road is','near my house.'],["I'm sorry,","I can't come today."],['Can I have more','cake, please?']];
const HALF_HE=['יום ההולדת של דוד בספטמבר.','יש מאה פרחים בפארק.','בבקשה תעזרו לי לחפש את המברשת שלי.','חשוב לטפל בחיית המחמד שלך.','לליז יש תחביב מיוחד.','אני הולך לישון בלילה.','סבתא שלי בת שמונים.','אנחנו שוחים יחד בבריכה.','בבקשה לשטוף ידיים.','דנה היא החברה הכי טובה שלי.','אני לא מוצא את הצעצוע שלי.','הקבוצה שלנו רוצה לנצח במרוץ.','בשנה יש שנים עשר חודשים.','ינואר הוא החודש הראשון בשנה.','בלילה אמא אוהבת לספר סיפור.','הבריכה סגורה כי קר.','שימו את השמיכה על המיטה.','בבקשה לחכות לי.','הילדים לומדים אנגלית בבית הספר.','יש לי רעיון טוב!','אבא שלי ואני משחקים שחמט יחד.','הילדים עם אמא שלהם.','הכביש קרוב לבית שלי.','סליחה, אני לא יכול לבוא היום.','אפשר עוד עוגה, בבקשה?'];
/* סוף שהוא מקום (at / in / near / on) מתאים להרבה התחלות, לכן יש רק אחד כזה בכל סט */
const PLACE=/^(at|in|near|on) /;
function halfSet(n,first){const o=first?[first]:[];for(const h of shuf(HALF)){if(o.length>=n)break;if(o.includes(h))continue;if(PLACE.test(h[1])&&o.some(x=>PLACE.test(x[1])))continue;o.push(h)}return o}
function read(){const set=halfSet(4,pick(HALF)),[a,b]=set[0],oth=set.slice(1).map(h=>h[1]);
 return Q('read','איך ממשיך המשפט?',a+' …',b,oth,`${a} ${b}`,`פירוש המשפט: <b>${HALF_HE[HALF.indexOf(set[0])]}</b><br>קוראים את כל המשפט ובודקים שהוא הגיוני.`)}

/* ---------- כתיבה: בונים משפט עם is / are / have / has ---------- */
const BUILD=[['👶','The baby is young.'],['👴','Grandpa is old.'],['😢','The kid is sad.'],['🤒','The boy is sick.'],['🐱','The cat is fat.'],['🦒','The giraffe is tall.'],['🏠','The house is near the road.'],
 ['⚽','The girl has a ball.'],['🧸','The boys have a toy.'],['🤫','She has a secret.'],['👧👧','The girls are tall.'],['🐶','The dog is short.'],['🎂','Liz has a birthday.'],
 ['🏊','The pool is closed.'],['👵','My grandmother is eighty.'],['🌸','The flowers are beautiful.'],['🏃','Tom is fast.'],['🏡','They have a nice house.'],['🐕🐕','The dogs are fat.'],['🧸','I have a new toy.'],
 ['🚗','The car is on the road.'],['😭','The baby is sad.'],['👫','We are friends.'],['💡','Mom has a good idea.'],['🛏️','Dad has a beautiful blanket.']];
const BUILD_HE={'The baby is young.':'התינוק צעיר.','Grandpa is old.':'סבא זקן.','The kid is sad.':'הילד עצוב.','The boy is sick.':'הילד חולה.','The cat is fat.':'החתול שמן.','The giraffe is tall.':'הג׳ירפה גבוהה.','The house is near the road.':'הבית קרוב לכביש.','The girl has a ball.':'לילדה יש כדור.','The boys have a toy.':'לילדים יש צעצוע.','She has a secret.':'יש לה סוד.','The girls are tall.':'הבנות גבוהות.','The dog is short.':'הכלב נמוך.','Liz has a birthday.':'לליז יש יום הולדת.','The pool is closed.':'הבריכה סגורה.','My grandmother is eighty.':'סבתא שלי בת שמונים.','The flowers are beautiful.':'הפרחים יפים.','Tom is fast.':'טום מהיר.','They have a nice house.':'יש להם בית נחמד.','The dogs are fat.':'הכלבים שמנים.','I have a new toy.':'יש לי צעצוע חדש.','The car is on the road.':'המכונית על הכביש.','The baby is sad.':'התינוק עצוב.','We are friends.':'אנחנו חברים.','Mom has a good idea.':'לאמא יש רעיון טוב.','Dad has a beautiful blanket.':'לאבא יש שמיכה יפה.'};
const SWAP={is:'are',are:'is',has:'have',have:'has'};
function build1(){const [pic,s]=pick(BUILD),words=s.replace(/\.$/,'').split(' ');
 const v=words.find(w=>SWAP[w]),extra=v?SWAP[v]:'not';
 const vi=words.indexOf(v),sub=words.slice(0,vi).join(' '),pl=/^(I|We|They|You)$/.test(sub)||/s$/.test(words[vi-1]),pr=sub==='I'?'I':pl?'They':'He / She / It';
 const pron=['I','We','They','You','She','He'].includes(sub);
 const ex=v?`פירוש: <b>${BUILD_HE[s]}</b><br>${L(`<b>${sub} ${v}</b>`)}${pron?'':pl?' (כמה, כמו '+L('They')+')':' (אחד, כמו '+L('He / She / It')+')'}<br>${/^(is|are)$/.test(v)?BE_RULE:HAVE_RULE}<br>המילה המיותרת: ${L('<b>'+extra+'</b>')}`:'';
 return{t:'build',pic,s,words,extra,ex,tiles:shuf([...words,extra])}}

const T=[
 {id:'vocab',n:'מילים',en:'vocabulary',ic:'📖',page:'46',rule:R('מילים מרשימת 103 המילים. זוכרים את הפירוש, ולא צריך לדעת לכתוב אותן.')},
 {id:'be',n:'am / is / are',en:'to be',ic:'😊',page:'21, 24, 31',
  rule:R(BE_RULE,'שלילה: '+NEG_RULE,'שאלה: '+L('am / is / are')+' באים בהתחלה: '+L('<b>Is</b> Dina at home now?'))},
 {id:'have',n:'have / has',en:'have / has',ic:'🎁',page:'38',
  rule:R(HAVE_RULE,'יש לי = '+L('I have')+' · יש לו = '+L('He has')+' · יש לה = '+L('She has'),'יש לנו = '+L('We have')+' · יש להם / להן = '+L('They have'))},
 {id:'there',n:'there is / are',en:'there is / there are',ic:'🌸',page:'15',
  rule:R('יש אחד: '+L('<b>There is</b> a pool')+' · יש כמה: '+L('<b>There are</b> a hundred flowers'),'שאלה: '+L('<b>Is there</b> …? / <b>Are there</b> …?')+' · שלילה: '+L("<b>There isn't</b> / <b>There aren't</b>"))},
 {id:'aan',n:'a / an',en:'a / an',ic:'💡',page:'12',
  rule:R('מתחילה בתנועה '+L('a, e, i, o, u')+' כותבים <b>an</b>: '+L('an idea')+' · '+L('an old toy'),'כל מילה אחרת כותבים <b>a</b>: '+L('a toy')+' · '+L('a good idea'))},
 {id:'plural',n:'יחיד ורבים',en:'plurals',ic:'🧸',page:'9',
  rule:R('רוב המילים מקבלות <b>s</b>: '+L('toy → toys')+' · '+L('flower → flowers'),'נגמרת ב־'+L('s, x, sh, ch, o')+' מקבלת <b>es</b>: '+L('brush → brushes'),'עיצור ואחריו <b>y</b> מקבל <b>ies</b>: '+L('hobby → hobbies'),'מילים מיוחדות: '+L('person → people')+' · '+L('child → children')+' · '+L('man → men'))},
 {id:'pron',n:'כינויי גוף',en:'pronouns',ic:'👧',page:'10',
  rule:R('אני = '+L('<b>I</b>')+' · אתה / את / אתם = '+L('<b>You</b>')+' · הוא = '+L('<b>He</b>')+' · היא = '+L('<b>She</b>'),'זה / זו (חפץ או חיה) = '+L('<b>It</b>')+' · אנחנו = '+L('<b>We</b>')+' · הם / הן = '+L('<b>They</b>'))},
 {id:'read',n:'קריאה',en:'reading',ic:'👀',page:'',rule:R('קוראים את תחילת המשפט ומוצאים את הסוף שמתאים לו (Match A to B).')},
 {id:'build',n:'בונים משפט',en:'writing',ic:'✍️',page:'',rule:R('במבחן כותבים משפטים על תמונה עם '+L('is / are')+' ועם '+L('have / has')+'. כאן מסדרים את המילים לפי הסדר. יש מילה אחת מיותרת!')}
];
const GEN={vocab,plural,pron,aan,there,be,have,read};
function make(t,mode){const id=t&&GEN[t]?t:pick(Object.keys(GEN));return GEN[id](mode)}

/* ---------- תרגילים לדף העבודה ---------- */
const ws={
 /* Match A to B: מילה באנגלית מול פירוש בעברית (בלי מספרים, כמו במבחן) */
 match(n=10){const w=shuf(WORDS.filter(x=>!/\(\d/.test(x.he))).slice(0,n);return w.map(x=>({en:x.en,he:x.he}))},
 /* Complete the sentences: בנק של 5 מילים מסוגים שונים, כדי שתהיה רק תשובה אחת */
 bank(n=5){const pos=shuf(['n','v','a','m','d','x']).slice(0,n);return shuf(pos.map(p=>pick(VS.filter(v=>v[1]===p)))).map(([w,,s])=>({w,s,full:fill(s,w)}))},
 halves(n=5){return shuf(halfSet(n)).map(([a,b])=>({a,b}))},
 build(n=4){const seen=new Set(),o=[];let g=0;while(o.length<n&&g++<200){const b=build1();if(seen.has(b.s))continue;seen.add(b.s);o.push(b)}return o}
};
window.GRAM={T,make,ws,build1,WORDS,W103};
})();

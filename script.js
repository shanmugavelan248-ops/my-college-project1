const bank={
"Software Developer":["What is a variable?","What is a function?","What is the difference between a list and a tuple?","How do you debug a program?","What is object-oriented programming?","How would you design a simple login page?"],
"Data Analyst":["What is data analysis?","What is the difference between mean and median?","What is a missing value?","How do you clean a dataset?","How would you visualize sales data?","How do you identify outliers?"],
"AI & Data Science":["What is artificial intelligence?","What is machine learning?","What is a dataset?","What is the difference between supervised and unsupervised learning?","What is overfitting?","How would you evaluate a classification model?"],
"HR Interview":["Tell me about yourself.","What are your strengths?","Why do you want this role?","Describe a time you worked in a team.","How do you handle a difficult deadline?","Describe how you resolved a disagreement."]};
const $=id=>document.getElementById(id);
let current=[];
$("generate").onclick=()=>{
 const role=$("role").value, start=$("level").value==="Beginner"?0:3;
 current=bank[role].slice(start,start+3);
 $("questions").replaceChildren();$("result").replaceChildren();
 current.forEach((q,i)=>{const wrap=document.createElement("div");wrap.className="question";const label=document.createElement("label");label.htmlFor="answer"+i;label.textContent=(i+1)+". "+q;const area=document.createElement("textarea");area.id="answer"+i;area.placeholder="Type your answer here";wrap.append(label,area);$("questions").append(wrap);});
 $("practice").hidden=false;
};
$("evaluate").onclick=()=>{
 const result=$("result");result.replaceChildren();
 current.forEach((q,i)=>{const words=$("answer"+i).value.trim().split(/\s+/).filter(Boolean).length;const p=document.createElement("p");p.textContent="Question "+(i+1)+": "+(words===0?"No answer yet.":words<15?"Try adding more explanation or an example.":"Good answer length. Check that your explanation is accurate and relevant.");result.append(p);});
};
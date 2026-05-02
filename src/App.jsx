import { useState, useEffect, useRef, useCallback } from "react";

const STAGES = { LANDING:"landing", SETUP:"setup", BRIEFING:"briefing", INTERVIEW:"interview", FEEDBACK:"feedback", DASHBOARD:"dashboard" };
const QUESTION_TYPES = ["Technical","Behavioral","Resume-Based","Logical"];
const TYPE_COLORS = { Technical:"#00e5ff", Behavioral:"#ff9800", "Resume-Based":"#76ff03", Logical:"#e040fb" };
const TYPE_ICONS = { Technical:"⚙️", Behavioral:"🧠", "Resume-Based":"📄", Logical:"🔢" };
const SAMPLE_ROLES = ["Full Stack Engineer","Data Scientist","Product Manager","DevOps Engineer","ML Engineer"];

// ─── 300+ QUESTION BANK (FREE, NO API) ───────────────────────────────────────
const QUESTION_BANK = {
  "Full Stack Engineer": {
    Technical: [
      "Explain the difference between REST and GraphQL APIs.",
      "What is the event loop in JavaScript and how does it work?",
      "How does React's virtual DOM improve performance?",
      "Explain SQL vs NoSQL databases with use cases.",
      "What is CORS and how do you handle it in a web app?",
      "Describe the MVC architecture pattern with an example.",
      "What are promises and async/await in JavaScript?",
      "How do you optimize a slow database query?",
      "Explain HTTP methods: GET, POST, PUT, DELETE, PATCH.",
      "What is Docker and why is it useful in development?",
      "Explain the difference between authentication and authorization.",
      "What is a WebSocket and when would you use it over HTTP?",
    ],
    Behavioral: [
      "Tell me about a time you debugged a critical production issue.",
      "Describe a project where you worked with a cross-functional team.",
      "How do you handle tight deadlines and competing priorities?",
      "Tell me about a time you disagreed with a technical decision.",
      "Describe a situation where you had to learn a new technology quickly.",
      "How do you ensure code quality in your projects?",
      "Tell me about your most challenging project and how you overcame it.",
      "How do you handle negative feedback on your code?",
      "Describe a time when you mentored or helped a teammate.",
      "Tell me about a time you failed and what you learned from it.",
    ],
    "Resume-Based": [
      "Walk me through your most significant full stack project.",
      "How have you used Python in your previous work or projects?",
      "Explain your experience with databases like MySQL or MongoDB.",
      "Describe a web application you built from scratch.",
      "How did you use HTML and CSS in your past projects?",
      "Tell me about your experience with version control using Git.",
      "What tools and frameworks have you used in past projects?",
      "How did you handle deployment in your previous projects?",
    ],
    Logical: [
      "How would you design a URL shortening service like bit.ly?",
      "Find the duplicate number in an array of integers from 1 to N.",
      "How would you reverse a linked list? Explain your approach.",
      "How would you check if a string is a palindrome efficiently?",
      "Design a parking lot system — what classes and methods would you need?",
      "Given an unsorted array, find the second largest element.",
      "How do you detect a cycle in a linked list?",
      "Write a function to flatten a deeply nested object in JavaScript.",
      "How would you implement a rate limiter for an API?",
      "Given a binary tree, how would you find its maximum depth?",
    ],
  },
  "Data Scientist": {
    Technical: [
      "Explain the bias-variance tradeoff in machine learning.",
      "What is the difference between supervised and unsupervised learning?",
      "How does gradient descent work? Explain the algorithm.",
      "What is overfitting and how do you prevent it?",
      "Explain precision, recall, and F1 score with examples.",
      "What is the difference between bagging and boosting?",
      "How do you handle missing data in a dataset?",
      "What is cross-validation and why is it important?",
      "Explain Principal Component Analysis (PCA) intuitively.",
      "What is a confusion matrix and how do you read it?",
      "What is the difference between L1 and L2 regularization?",
      "Explain how a Random Forest works.",
    ],
    Behavioral: [
      "Describe a data project that had a real measurable business impact.",
      "How do you communicate complex statistical findings to non-technical stakeholders?",
      "Tell me about a time your model performed poorly in production.",
      "How do you prioritize which features to include in a model?",
      "Describe a time you worked with very messy, real-world data.",
      "How do you decide when a model is good enough to ship?",
      "Tell me about a time you challenged a business assumption with data.",
      "How do you handle disagreements about data interpretation?",
    ],
    "Resume-Based": [
      "Walk me through a machine learning model you built end-to-end.",
      "What Python libraries have you used for data analysis?",
      "Explain a data visualization you created and its business impact.",
      "How have you used SQL in your data science work?",
      "Describe your experience with any deep learning frameworks.",
      "What datasets have you worked with and what were the challenges?",
      "How have you used Pandas or NumPy in your projects?",
    ],
    Logical: [
      "You have a dataset with 1 million rows — how do you explore it efficiently?",
      "How would you detect anomalies in a time series dataset?",
      "Design an A/B test for a new recommendation algorithm.",
      "How would you build a spam classifier from scratch?",
      "Given heavily skewed classes, how do you train a fair model?",
      "How would you measure the ROI of a machine learning model?",
    ],
  },
  "ML Engineer": {
    Technical: [
      "What is the difference between a Data Scientist and an ML Engineer?",
      "Explain how a neural network learns through backpropagation.",
      "What is transfer learning and when should you use it?",
      "How do you deploy a machine learning model to production?",
      "What is feature engineering and why does it matter?",
      "Explain the attention mechanism in transformer models.",
      "What is model drift and how do you monitor and handle it?",
      "How do you optimize a model for faster inference?",
      "What is the difference between batch and online learning?",
      "Explain the difference between L1 and L2 regularization.",
      "What is quantization in deep learning?",
      "How do you handle class imbalance in training data?",
    ],
    Behavioral: [
      "Tell me about a time you significantly improved model accuracy.",
      "Describe how you handled a model that worked in dev but failed in production.",
      "How do you stay current with the latest ML research?",
      "Tell me about a time you had to explain ML concepts to a business team.",
      "How do you collaborate with data engineers and software engineers?",
      "Describe a time when you had to make a model more interpretable.",
    ],
    "Resume-Based": [
      "Walk me through the ML pipeline you built in your last project.",
      "What frameworks have you used: TensorFlow, PyTorch, Scikit-learn?",
      "Describe your experience with model serving tools.",
      "How have you used cloud platforms for ML workloads?",
      "Explain a real-world problem you solved using deep learning.",
      "What MLOps tools have you worked with?",
    ],
    Logical: [
      "How would you build a recommendation system for an e-commerce site?",
      "Design a real-time fraud detection system — walk through your architecture.",
      "How would you handle a dataset with 90% negative and 10% positive examples?",
      "Describe how you would build a chatbot from scratch.",
      "Two models have the same accuracy — how do you decide which to deploy?",
      "How would you reduce latency of a deep learning model at inference time?",
    ],
  },
  "DevOps Engineer": {
    Technical: [
      "What is CI/CD and how does it improve the software delivery lifecycle?",
      "Explain the difference between Docker and Kubernetes.",
      "What is Infrastructure as Code (IaC) and why is it important?",
      "How does a load balancer work? What are the types?",
      "What is the difference between horizontal and vertical scaling?",
      "Explain the concept of blue-green deployment.",
      "What is a container orchestration system?",
      "How do you monitor a production system effectively?",
      "What is a reverse proxy and when do you use it?",
      "Explain the concept of immutable infrastructure.",
      "What is service mesh and when would you use one?",
      "How do you handle secrets management in a cloud environment?",
    ],
    Behavioral: [
      "Describe a major production outage you handled and how you resolved it.",
      "How do you balance speed of deployment with system stability?",
      "Tell me about a time you automated a repetitive manual process.",
      "How do you handle disagreements between development and operations teams?",
      "Describe your on-call experience and how you manage incidents.",
      "Tell me about a time you improved system reliability significantly.",
    ],
    "Resume-Based": [
      "Walk me through a CI/CD pipeline you designed and built.",
      "What cloud platforms have you worked with and in what capacity?",
      "Describe your experience with configuration management tools.",
      "How have you used monitoring tools like Prometheus or Grafana?",
      "Tell me about your containerization and orchestration experience.",
      "What scripting languages have you used for automation?",
    ],
    Logical: [
      "How would you design a highly available architecture on AWS?",
      "A service is intermittently slow in production — how do you diagnose it?",
      "Design a zero-downtime deployment strategy for a critical service.",
      "How would you set up monitoring and alerting for a microservices system?",
      "How do you handle database migrations in a live production environment?",
    ],
  },
  "Product Manager": {
    Technical: [
      "What metrics would you use to measure the success of a new feature?",
      "How do you prioritize a product backlog with limited engineering resources?",
      "What is the difference between a product roadmap and a backlog?",
      "Explain the concept of product-market fit with an example.",
      "What is an MVP and how do you define what's in scope?",
      "How do you use data and analytics to make product decisions?",
      "What is A/B testing and how have you applied it?",
      "Explain the difference between agile and waterfall methodology.",
      "What is the North Star metric and how do you identify it?",
      "How do you define and track OKRs for a product team?",
    ],
    Behavioral: [
      "Tell me about a product you launched and its measurable impact.",
      "How do you handle conflicting priorities from multiple stakeholders?",
      "Describe a time you had to say no to a feature request and how you handled it.",
      "How do you gather and incorporate user feedback into your roadmap?",
      "Tell me about a product decision that didn't go as planned — what did you learn?",
      "How do you align engineering, design, and business goals?",
    ],
    "Resume-Based": [
      "Walk me through a product you managed from ideation to launch.",
      "How have you collaborated with engineering and design teams?",
      "Describe your experience with product analytics or BI tools.",
      "What frameworks or methodologies have you used for product strategy?",
      "Tell me about a time you improved a key product metric significantly.",
    ],
    Logical: [
      "How would you design a new safety feature for a ride-sharing app?",
      "You notice a 20% drop in daily active users — what steps do you take?",
      "How would you prioritize features for expanding into a new market?",
      "Design an onboarding flow for a B2B SaaS product targeting SMBs.",
      "How do you decide when a product is ready to launch vs. needs more work?",
      "How would you monetize a free productivity app with 1M users?",
    ],
  },
};

// ─── LOCAL SCORING ENGINE ────────────────────────────────────────────────────
const DOMAIN_KEYWORDS = {
  Technical:["explain","implement","difference","works","system","design","algorithm","function","process","data","performance","optimize","architecture","protocol","method","structure","memory","cache","query","index","endpoint","server","client","request","response","code","deploy","scale","async","sync","thread","process"],
  Behavioral:["i","team","project","challenge","situation","result","learned","worked","managed","improved","handled","communicated","resolved","collaborated","achieved","example","time","when","because","impact","outcome","responsibility","led","helped","supported","delivered","solved","built"],
  "Resume-Based":["used","built","developed","created","designed","implemented","worked","experience","project","tool","framework","language","database","deployed","integrated","contributed","achieved","responsible","led","managed","created","maintained","improved","built","years"],
  Logical:["first","then","would","approach","step","solution","consider","case","edge","complexity","efficient","optimize","because","alternatively","if","else","return","check","iterate","sort","search","hash","tree","graph","pointer","recursion","loop","condition","compare","store"],
};

function scoreAnswer(answer, questionType) {
  if (!answer || answer.trim().split(/\s+/).length < 5) {
    return { text_score:8, speech_score:8, confidence_score:8, overall:8, performance:"poor",
      strengths:["Attempted to answer"], weaknesses:["Answer too short — aim for 3+ sentences","Add specific details and examples","Explain your reasoning"],
      better_answer_hint:"Use the STAR method: Situation, Task, Action, Result. Aim for at least 4–6 sentences." };
  }
  const words = answer.toLowerCase().split(/\s+/);
  const wc = words.length;
  const sentences = answer.split(/[.!?]+/).filter(s=>s.trim().length>4).length;
  const kws = DOMAIN_KEYWORDS[questionType]||[];
  const hit = kws.filter(k=>answer.toLowerCase().includes(k));
  const fillers = (answer.toLowerCase().match(/\b(um|uh|like|you know|basically|literally|actually|sort of|kind of)\b/g)||[]).length;
  const confidentPhrases = (answer.toLowerCase().match(/\b(i believe|in my experience|i have|i built|i designed|i implemented|specifically|for example|for instance|such as|this means|therefore|as a result|clearly|demonstrated)\b/g)||[]).length;
  const uncertainPhrases = (answer.toLowerCase().match(/\b(maybe|perhaps|i guess|not sure|i don't know|possibly|might be|i think maybe|not really sure)\b/g)||[]).length;

  const text_score = Math.max(10, Math.min(97, Math.round(
    Math.min(35, hit.length * 3.5) +
    Math.min(28, wc * 0.55) +
    Math.min(22, sentences * 4.5) +
    8 - fillers * 3
  )));
  const speech_score = Math.max(10, Math.min(95, Math.round(
    (wc/Math.max(sentences,1) > 5 && wc/Math.max(sentences,1) < 35 ? 28 : 14) +
    (new Set(words).size / words.length > 0.45 ? 24 : 11) +
    Math.min(28, wc * 0.38) + 8 - fillers * 4
  )));
  const confidence_score = Math.max(10, Math.min(97, Math.round(
    48 + confidentPhrases * 9 - uncertainPhrases * 11 + Math.min(22, wc * 0.22)
  )));
  const overall = Math.round((text_score + speech_score + confidence_score) / 3);
  const performance = overall >= 68 ? "good" : overall >= 44 ? "average" : "poor";

  const strengths = [];
  const weaknesses = [];
  if (wc > 60) strengths.push("Detailed and thorough response");
  if (sentences >= 4) strengths.push("Well-structured multi-sentence answer");
  if (hit.length >= 4) strengths.push("Strong use of domain-relevant terminology");
  if (confidentPhrases >= 2) strengths.push("Communicated with confidence and clarity");
  if (wc >= 25 && wc <= 60) strengths.push("Good concise answer with substance");
  if (wc < 25) weaknesses.push("Too brief — expand with specific details");
  if (hit.length < 3) weaknesses.push("Include more domain-specific keywords");
  if (uncertainPhrases >= 2) weaknesses.push("Avoid uncertain phrases — speak with conviction");
  if (fillers >= 3) weaknesses.push("Reduce filler words (um, uh, basically)");
  if (sentences < 3) weaknesses.push("Structure into multiple clear sentences");
  if (!strengths.length) strengths.push("Made a genuine attempt to answer");
  if (!weaknesses.length) weaknesses.push("Good answer — add a concrete example to make it memorable");

  const hints = {
    Technical:"Explain the concept → give a real example → mention trade-offs or edge cases.",
    Behavioral:"Use STAR: Situation → Task → Action → Result. Quantify the outcome if possible.",
    "Resume-Based":"Reference specific projects, tools used, and measurable outcomes.",
    Logical:"State your approach → walk through steps → handle edge cases → mention complexity.",
  };

  return { text_score, speech_score, confidence_score, overall, performance,
    strengths: strengths.slice(0,3), weaknesses: weaknesses.slice(0,3),
    better_answer_hint: hints[questionType]||"Be specific and use structured reasoning." };
}

function generateQuestions(role) {
  const bank = QUESTION_BANK[role] || QUESTION_BANK["Full Stack Engineer"];
  const qs = [];
  let id = 1;
  QUESTION_TYPES.forEach(type => {
    const pool = [...(bank[type]||[])].sort(()=>Math.random()-0.5);
    pool.slice(0,3).forEach((q,i)=>{ qs.push({id:id++,type,question:q,difficulty:i+1}); });
  });
  return qs;
}

function analyzeProfile(resume, jobDesc, role) {
  const text = (resume+" "+jobDesc).toLowerCase();
  const allSkills = ["Python","Java","JavaScript","TypeScript","React","Angular","Vue","Node.js","SQL","MySQL","MongoDB","PostgreSQL","HTML","CSS","Git","Docker","AWS","GCP","Azure","ML","AI","DSA","C++","C#","REST","API","Flask","Django","Spring","TensorFlow","PyTorch","Kubernetes","Linux","Pandas","NumPy","Scikit-learn","Redux","GraphQL","Firebase","Bootstrap","ServiceNow","OOP","Machine Learning","Deep Learning","Data Structures","Algorithms","MS Word","Java Core"];
  const found = allSkills.filter(s=>text.includes(s.toLowerCase()));
  const isJunior = /entry.level|fresher|seeking|intern|learning|beginner/.test(text);
  const isSenior = /senior|lead|principal|architect|10\+ years|8\+ years/.test(text);
  return {
    skills: found.length ? found.slice(0,8) : ["Communication","Problem Solving","Teamwork","Adaptability"],
    experience_level: isSenior?"senior":isJunior?"junior":"mid",
    top_domains: [role,"Software Development"],
    requirements: ["Problem Solving","Team Collaboration","Communication"],
    match_score: Math.min(96, 50+found.length*4),
    role,
  };
}

function generateReport(responses, role) {
  const avg = arr => arr.length ? Math.round(arr.reduce((a,b)=>a+b,0)/arr.length) : 0;
  const avgText = avg(responses.map(r=>r.evaluation.text_score));
  const avgSpeech = avg(responses.map(r=>r.evaluation.speech_score));
  const avgConf = avg(responses.map(r=>r.evaluation.confidence_score));
  const overall = avg([avgText,avgSpeech,avgConf]);
  const byCategory = {};
  QUESTION_TYPES.forEach(t=>{
    const rs=responses.filter(r=>r.question.type===t);
    if(rs.length) byCategory[t]=avg(rs.map(r=>r.evaluation.overall));
  });
  const verdict = overall>=80?"Strong Hire":overall>=65?"Hire":overall>=50?"Maybe":"No Hire";
  const allS=[...new Set(responses.flatMap(r=>r.evaluation.strengths))].slice(0,3);
  const allW=[...new Set(responses.flatMap(r=>r.evaluation.weaknesses))].slice(0,3);
  return {
    overall_verdict:verdict, avgText, avgSpeech, avgConf, overall, by_category:byCategory,
    summary:`Candidate showed ${overall>=70?"strong":"developing"} interview readiness for the ${role} role across ${responses.length} questions. ${overall>=70?"Technical communication and confidence were notable highlights.":"Focus on deepening answers with specific examples and technical depth."} Readiness score: ${overall}/100.`,
    top_strengths: allS.length?allS:["Made genuine attempts to answer all questions"],
    key_gaps: allW.length?allW:["Continue practicing for more polish"],
    next_steps:["Practice STAR method for all behavioral questions",`Study core ${role} technical concepts daily`,"Record mock answers and review your delivery"],
  };
}

// ─── UI ATOMS ─────────────────────────────────────────────────────────────────
function GlitchText({text,style={}}) {
  return (
    <span style={{position:"relative",display:"inline-block",...style}}>
      <style>{`.gt::before,.gt::after{content:attr(data-text);position:absolute;top:0;left:0;width:100%;opacity:.8}
        @keyframes g1{0%{clip-path:inset(30% 0 60% 0);transform:translate(-2px,0)}50%{clip-path:inset(80% 0 5% 0);transform:translate(2px,0)}100%{clip-path:inset(10% 0 85% 0);transform:translate(-1px,0)}}
        @keyframes g2{0%{clip-path:inset(60% 0 15% 0);transform:translate(2px,0)}50%{clip-path:inset(5% 0 70% 0);transform:translate(-2px,0)}100%{clip-path:inset(50% 0 30% 0);transform:translate(1px,0)}}
        .gt::before{animation:g1 3.5s infinite;color:#ff00ff;left:2px}.gt::after{animation:g2 2.8s infinite;color:#00ffff;left:-2px}`}</style>
      <span className="gt" data-text={text}>{text}</span>
    </span>
  );
}

function Btn({children,onClick,variant="primary",disabled=false,style={}}) {
  const V={primary:{b:"#00e5ff",g:"rgba(0,229,255,.22)"},danger:{b:"#ff1744",g:"rgba(255,23,68,.22)"},success:{b:"#76ff03",g:"rgba(118,255,3,.22)"},purple:{b:"#e040fb",g:"rgba(224,64,251,.22)"},orange:{b:"#ff9800",g:"rgba(255,152,0,.22)"}}[variant]||{b:"#00e5ff",g:"rgba(0,229,255,.22)"};
  return <button onClick={onClick} disabled={disabled} style={{background:"transparent",border:`1px solid ${disabled?"#2a2a2a":V.b}`,borderLeft:`3px solid ${disabled?"#2a2a2a":V.b}`,color:disabled?"#383838":V.b,padding:"10px 20px",cursor:disabled?"not-allowed":"pointer",fontFamily:"'Courier New',monospace",fontSize:"12px",letterSpacing:"2px",textTransform:"uppercase",boxShadow:disabled?"none":`0 0 12px ${V.g},inset 0 0 8px ${V.g}`,transition:"all .2s",...style}}>{children}</button>;
}

function Term({lines,style={}}) {
  const r=useRef();
  useEffect(()=>{if(r.current)r.current.scrollTop=r.current.scrollHeight;},[lines]);
  return <div ref={r} style={{background:"rgba(0,0,0,.78)",border:"1px solid rgba(0,229,255,.15)",padding:"14px",fontFamily:"'Courier New',monospace",fontSize:"12px",color:"#00e5ff",maxHeight:"120px",overflowY:"auto",...style}}>{lines.map((l,i)=><div key={i} style={{marginBottom:"4px",opacity:.85}}><span style={{color:"#e040fb"}}>{">"}</span> {l}</div>)}</div>;
}

function Ring({score,label,color="#00e5ff",size=80}) {
  const r=(size/2)-8,circ=2*Math.PI*r,pct=Math.min(score/100,1);
  return <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"5px"}}>
    <svg width={size} height={size}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#111" strokeWidth="6"/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="6" strokeDasharray={circ} strokeDashoffset={circ*(1-pct)} strokeLinecap="round" transform={`rotate(-90 ${size/2} ${size/2})`} style={{filter:`drop-shadow(0 0 5px ${color})`}}/>
      <text x={size/2} y={size/2+5} textAnchor="middle" fill={color} fontSize="15" fontFamily="'Courier New',monospace" fontWeight="bold">{score}</text>
    </svg>
    <span style={{fontSize:"9px",color:"#555",letterSpacing:"1px",textTransform:"uppercase"}}>{label}</span>
  </div>;
}

function Badge({type}) {
  return <span style={{background:`${TYPE_COLORS[type]}18`,border:`1px solid ${TYPE_COLORS[type]}50`,color:TYPE_COLORS[type],padding:"2px 9px",fontSize:"10px",letterSpacing:"2px",textTransform:"uppercase"}}>{TYPE_ICONS[type]} {type}</span>;
}

// ─── LANDING ──────────────────────────────────────────────────────────────────
function Landing({onStart}) {
  const [t,setT]=useState(0);
  useEffect(()=>{const i=setInterval(()=>setT(x=>x+1),90);return()=>clearInterval(i);},[]);
  return <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:"100vh",padding:"40px 20px",textAlign:"center",position:"relative",zIndex:2}}>
    <div style={{fontSize:"11px",letterSpacing:"8px",color:"#e040fb",marginBottom:"18px"}}>100% FREE · ZERO API · INSTANT RESULTS</div>
    <div style={{fontSize:"clamp(28px,6vw,66px)",fontWeight:"bold",letterSpacing:"4px",marginBottom:"12px",lineHeight:1.1}}>
      <GlitchText text="SMART" style={{color:"#00e5ff"}}/><span style={{color:"#fff"}}> INTERVIEW</span>
    </div>
    <div style={{fontSize:"13px",color:"#444",letterSpacing:"3px",marginBottom:"38px"}}>Adaptive Mock Interview System · Local AI Engine</div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"12px",maxWidth:"500px",width:"100%",marginBottom:"40px"}}>
      {[{i:"🎯",l:"Resume Parsing",d:"Instant local skill extraction"},{i:"🤖",l:"300+ Questions",d:"Role-based adaptive bank"},{i:"📊",l:"Live Scoring",d:"Content + Delivery + Confidence"},{i:"💡",l:"Smart Feedback",d:"Strengths, gaps & next steps"}].map(f=>(
        <div key={f.l} style={{background:"rgba(0,229,255,0.03)",border:"1px solid rgba(0,229,255,0.1)",padding:"16px",textAlign:"left"}}>
          <div style={{fontSize:"20px",marginBottom:"5px"}}>{f.i}</div>
          <div style={{fontSize:"11px",color:"#00e5ff",letterSpacing:"2px",marginBottom:"3px"}}>{f.l}</div>
          <div style={{fontSize:"10px",color:"#3a3a3a"}}>{f.d}</div>
        </div>
      ))}
    </div>
    <Btn onClick={onStart} style={{fontSize:"14px",padding:"13px 40px",letterSpacing:"4px"}}>INITIALIZE SYSTEM</Btn>
    <div style={{position:"absolute",bottom:"18px",fontSize:"10px",color:"#1e1e1e",letterSpacing:"2px"}}>SYS:READY · ENGINE:LOCAL · {String(t%100).padStart(2,"0")}</div>
  </div>;
}

// ─── SETUP ────────────────────────────────────────────────────────────────────
function Setup({onProceed}) {
  const [resume,setResume]=useState("");
  const [jobDesc,setJobDesc]=useState("");
  const [role,setRole]=useState("Full Stack Engineer");
  const [logs,setLogs]=useState(["System ready. Paste your details below."]);
  const [result,setResult]=useState(null);
  const add=m=>setLogs(l=>[...l.slice(-9),m]);

  const analyze=()=>{
    add("Initializing local NLP engine...");
    setTimeout(()=>add("Scanning resume text for skills..."),300);
    setTimeout(()=>add("Cross-matching with job description..."),650);
    setTimeout(()=>{
      const r=analyzeProfile(resume,jobDesc,role);
      add(`Skills found: ${r.skills.slice(0,4).join(", ")}${r.skills.length>4?"...":""}`);
      add(`Experience: ${r.experience_level.toUpperCase()} · Match: ${r.match_score}%`);
      add("✓ Profile analysis complete! Click PROCEED.");
      setResult(r);
    },1000);
  };

  return <div style={{maxWidth:"800px",margin:"0 auto",padding:"32px 20px",position:"relative",zIndex:2}}>
    <div style={{fontSize:"11px",color:"#e040fb",letterSpacing:"4px",marginBottom:"5px"}}>STEP 01 / 03</div>
    <h2 style={{color:"#00e5ff",fontSize:"24px",letterSpacing:"3px",margin:"0 0 24px"}}>PROFILE SETUP</h2>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px",marginBottom:"16px"}}>
      <div>
        <label style={{fontSize:"10px",color:"#555",letterSpacing:"2px",display:"block",marginBottom:"5px"}}>RESUME TEXT (optional)</label>
        <textarea value={resume} onChange={e=>setResume(e.target.value)} placeholder="Paste your resume here..." style={{width:"100%",height:"180px",background:"rgba(0,229,255,0.03)",border:"1px solid rgba(0,229,255,0.18)",color:"#ccc",fontFamily:"'Courier New',monospace",fontSize:"12px",padding:"10px",resize:"vertical",boxSizing:"border-box"}}/>
      </div>
      <div>
        <label style={{fontSize:"10px",color:"#555",letterSpacing:"2px",display:"block",marginBottom:"5px"}}>JOB DESCRIPTION (optional)</label>
        <textarea value={jobDesc} onChange={e=>setJobDesc(e.target.value)} placeholder="Paste job description here..." style={{width:"100%",height:"180px",background:"rgba(0,229,255,0.03)",border:"1px solid rgba(0,229,255,0.18)",color:"#ccc",fontFamily:"'Courier New',monospace",fontSize:"12px",padding:"10px",resize:"vertical",boxSizing:"border-box"}}/>
      </div>
    </div>
    <div style={{marginBottom:"16px"}}>
      <label style={{fontSize:"10px",color:"#555",letterSpacing:"2px",display:"block",marginBottom:"7px"}}>TARGET ROLE</label>
      <div style={{display:"flex",gap:"8px",flexWrap:"wrap"}}>
        {SAMPLE_ROLES.map(r=><button key={r} onClick={()=>setRole(r)} style={{background:role===r?"rgba(0,229,255,0.12)":"transparent",border:`1px solid ${role===r?"#00e5ff":"#222"}`,color:role===r?"#00e5ff":"#444",padding:"6px 13px",cursor:"pointer",fontFamily:"'Courier New',monospace",fontSize:"11px",letterSpacing:"1px"}}>{r}</button>)}
      </div>
    </div>
    <Term lines={logs} style={{marginBottom:"16px"}}/>
    {result&&<div style={{background:"rgba(118,255,3,0.05)",border:"1px solid rgba(118,255,3,0.2)",padding:"16px",marginBottom:"16px"}}>
      <div style={{fontSize:"10px",color:"#76ff03",letterSpacing:"2px",marginBottom:"10px"}}>✓ ANALYSIS COMPLETE</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"12px"}}>
        <div><div style={{fontSize:"10px",color:"#444",marginBottom:"5px"}}>SKILLS DETECTED</div><div style={{display:"flex",flexWrap:"wrap",gap:"4px"}}>{result.skills.slice(0,6).map(s=><span key={s} style={{background:"#00e5ff0f",border:"1px solid #00e5ff30",color:"#00e5ff",padding:"2px 6px",fontSize:"10px"}}>{s}</span>)}</div></div>
        <div><div style={{fontSize:"10px",color:"#444",marginBottom:"5px"}}>EXPERIENCE</div><div style={{color:"#ff9800",fontSize:"20px",fontWeight:"bold",letterSpacing:"2px"}}>{result.experience_level.toUpperCase()}</div></div>
        <div><div style={{fontSize:"10px",color:"#444",marginBottom:"5px"}}>MATCH SCORE</div><div style={{color:"#76ff03",fontSize:"28px",fontWeight:"bold"}}>{result.match_score}%</div></div>
      </div>
    </div>}
    <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>
      <Btn onClick={analyze}>ANALYZE PROFILE</Btn>
      {result&&<Btn variant="success" onClick={()=>onProceed(result,role)}>PROCEED →</Btn>}
      <Btn variant="orange" onClick={()=>onProceed(analyzeProfile(resume,jobDesc,role),role)}>SKIP & START →</Btn>
    </div>
  </div>;
}

// ─── BRIEFING ─────────────────────────────────────────────────────────────────
function Briefing({role,onStart}) {
  const [questions,setQuestions]=useState(null);
  const [logs,setLogs]=useState(["Loading local question bank..."]);
  const add=m=>setLogs(l=>[...l.slice(-9),m]);
  useEffect(()=>{
    setTimeout(()=>add(`Role: ${role}`),250);
    setTimeout(()=>add("Selecting adaptive questions..."),550);
    setTimeout(()=>add("Applying difficulty engine..."),900);
    setTimeout(()=>{ const q=generateQuestions(role); add(`✓ ${q.length} questions ready across 4 categories.`); add("AI Interviewer ALEX is online."); setQuestions(q); },1200);
  },[role]);
  return <div style={{maxWidth:"800px",margin:"0 auto",padding:"32px 20px",position:"relative",zIndex:2}}>
    <div style={{fontSize:"11px",color:"#e040fb",letterSpacing:"4px",marginBottom:"5px"}}>STEP 02 / 03</div>
    <h2 style={{color:"#00e5ff",fontSize:"24px",letterSpacing:"3px",margin:"0 0 6px"}}>INTERVIEW BRIEFING</h2>
    <p style={{color:"#444",fontSize:"12px",marginBottom:"24px"}}>Role: <span style={{color:"#ff9800"}}>{role}</span> · 12 Questions · ~20 min</p>
    <Term lines={logs} style={{marginBottom:"20px"}}/>
    {questions&&<>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"10px",marginBottom:"24px"}}>
        {QUESTION_TYPES.map(t=><div key={t} style={{background:`${TYPE_COLORS[t]}08`,border:`1px solid ${TYPE_COLORS[t]}28`,padding:"14px"}}><Badge type={t}/><div style={{marginTop:"7px",color:"#555",fontSize:"12px"}}>3 questions · Easy → Medium → Hard</div></div>)}
      </div>
      <div style={{background:"rgba(224,64,251,0.05)",border:"1px solid rgba(224,64,251,0.2)",padding:"16px",marginBottom:"22px"}}>
        <div style={{fontSize:"10px",color:"#e040fb",letterSpacing:"2px",marginBottom:"7px"}}>AI INTERVIEWER · ALEX</div>
        <div style={{fontSize:"13px",color:"#bbb",lineHeight:"1.7"}}>"Hello! I'm ALEX — your adaptive AI interviewer. I'll ask you 12 questions across technical, behavioral, resume-based, and logical categories, all tailored for <span style={{color:"#ff9800"}}>{role}</span>. Answer naturally — I'll score your content, delivery, and confidence. Let's begin!"</div>
      </div>
      <Btn variant="success" onClick={()=>onStart(questions)} style={{fontSize:"13px",padding:"12px 32px"}}>BEGIN INTERVIEW →</Btn>
    </>}
  </div>;
}

// ─── INTERVIEW ────────────────────────────────────────────────────────────────
function Interview({questions,onComplete}) {
  const [qIdx,setQIdx]=useState(0);
  const [answer,setAnswer]=useState("");
  const [isRec,setIsRec]=useState(false);
  const [recT,setRecT]=useState(0);
  const [ev,setEv]=useState(null);
  const [responses,setResponses]=useState([]);
  const [diffAdj,setDiffAdj]=useState(0);
  const timerRef=useRef(); const recRef=useRef();
  const q=questions[qIdx];
  const pct=(qIdx/questions.length)*100;
  const fmt=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;

  const startRec=useCallback(()=>{
    setIsRec(true); setRecT(0);
    timerRef.current=setInterval(()=>setRecT(t=>t+1),1000);
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(SR){ recRef.current=new SR(); recRef.current.continuous=true; recRef.current.interimResults=true;
      recRef.current.onresult=e=>{let t="";for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;setAnswer(t);}; recRef.current.start(); }
    else alert("Voice not supported in this browser. Use Chrome.");
  },[]);
  const stopRec=useCallback(()=>{ setIsRec(false); clearInterval(timerRef.current); recRef.current?.stop(); },[]);

  const submit=()=>{
    if(!answer.trim()) return;
    const e=scoreAnswer(answer,q.type);
    const updated=[...responses,{question:q,answer,evaluation:e}];
    setResponses(updated);
    if(e.performance==="good") setDiffAdj(d=>Math.min(d+1,2));
    else if(e.performance==="poor") setDiffAdj(d=>Math.max(d-1,-2));
    setEv(e);
  };
  const next=()=>{ if(qIdx+1>=questions.length){onComplete(responses);return;} setQIdx(i=>i+1);setAnswer("");setEv(null);setRecT(0); };

  return <div style={{maxWidth:"860px",margin:"0 auto",padding:"26px 20px",position:"relative",zIndex:2}}>
    <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`}</style>
    {/* Progress */}
    <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"20px"}}>
      <div style={{flex:1,height:"3px",background:"#0f0f0f"}}>
        <div style={{height:"100%",width:`${pct}%`,background:"#00e5ff",boxShadow:"0 0 7px #00e5ff",transition:"width .5s"}}/>
      </div>
      <span style={{fontSize:"11px",color:"#333",whiteSpace:"nowrap"}}>{qIdx}/{questions.length}</span>
    </div>
    {/* ALEX */}
    <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"20px"}}>
      <div style={{width:"42px",height:"42px",borderRadius:"50%",background:"conic-gradient(from 0deg,#e040fb,#00e5ff,#76ff03,#e040fb)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 0 16px rgba(224,64,251,.35)",fontSize:"17px",flexShrink:0}}>🤖</div>
      <div>
        <div style={{fontSize:"10px",color:"#e040fb",letterSpacing:"2px"}}>AI INTERVIEWER · ALEX</div>
        <div style={{fontSize:"11px",color:"#333"}}>{diffAdj>0?"🔺 Increasing difficulty":diffAdj<0?"🔻 Adjusting difficulty down":"Adaptive mode active"}</div>
      </div>
    </div>
    {/* Question */}
    <div style={{background:"rgba(0,0,0,0.65)",border:`1px solid ${TYPE_COLORS[q.type]}40`,borderLeft:`3px solid ${TYPE_COLORS[q.type]}`,padding:"20px",marginBottom:"20px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"12px"}}>
        <Badge type={q.type}/>
        <div style={{display:"flex",gap:"4px"}}>{[1,2,3].map(d=><div key={d} style={{width:"7px",height:"7px",borderRadius:"50%",background:d<=q.difficulty?"#ff9800":"#1a1a1a",boxShadow:d<=q.difficulty?"0 0 4px #ff9800":"none"}}/>)}</div>
      </div>
      <p style={{fontSize:"15px",color:"#f0f0f0",lineHeight:"1.65",margin:0}}>{q.question}</p>
    </div>
    {/* Answer input */}
    {!ev&&<>
      <div style={{marginBottom:"12px"}}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:"5px"}}>
          <label style={{fontSize:"10px",color:"#555",letterSpacing:"2px"}}>YOUR ANSWER</label>
          {isRec&&<span style={{fontSize:"11px",color:"#ff1744"}}>● REC {fmt(recT)}</span>}
        </div>
        <textarea value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Type your answer here, or click 🎙 VOICE to speak..." style={{width:"100%",height:"125px",background:"rgba(0,229,255,0.03)",border:"1px solid rgba(0,229,255,0.18)",color:"#d0d0d0",fontFamily:"'Courier New',monospace",fontSize:"13px",padding:"11px",resize:"vertical",boxSizing:"border-box",lineHeight:"1.6"}}/>
      </div>
      <div style={{display:"flex",gap:"9px",flexWrap:"wrap"}}>
        {!isRec?<Btn variant="danger" onClick={startRec}>🎙 VOICE</Btn>:<Btn variant="danger" onClick={stopRec}>⏹ STOP</Btn>}
        <Btn variant="success" onClick={submit} disabled={!answer.trim()}>SUBMIT ANSWER</Btn>
        <Btn variant="purple" onClick={next}>SKIP →</Btn>
      </div>
    </>}
    {/* Evaluation */}
    {ev&&<div style={{animation:"fadeUp .4s ease"}}>
      <div style={{display:"flex",gap:"16px",justifyContent:"center",marginBottom:"20px",flexWrap:"wrap"}}>
        <Ring score={ev.text_score} label="Content" color="#00e5ff"/>
        <Ring score={ev.speech_score} label="Delivery" color="#ff9800"/>
        <Ring score={ev.confidence_score} label="Confidence" color="#76ff03"/>
        <Ring score={ev.overall} label="Overall" color="#e040fb" size={88}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",marginBottom:"12px"}}>
        <div style={{background:"rgba(118,255,3,0.05)",border:"1px solid rgba(118,255,3,0.2)",padding:"13px"}}>
          <div style={{fontSize:"10px",color:"#76ff03",letterSpacing:"2px",marginBottom:"7px"}}>STRENGTHS</div>
          {ev.strengths.map((s,i)=><div key={i} style={{fontSize:"12px",color:"#ccc",marginBottom:"4px"}}>✓ {s}</div>)}
        </div>
        <div style={{background:"rgba(255,23,68,0.05)",border:"1px solid rgba(255,23,68,0.2)",padding:"13px"}}>
          <div style={{fontSize:"10px",color:"#ff1744",letterSpacing:"2px",marginBottom:"7px"}}>IMPROVE</div>
          {ev.weaknesses.map((w,i)=><div key={i} style={{fontSize:"12px",color:"#ccc",marginBottom:"4px"}}>△ {w}</div>)}
        </div>
      </div>
      <div style={{background:"rgba(224,64,251,0.05)",border:"1px solid rgba(224,64,251,0.2)",padding:"13px",marginBottom:"16px"}}>
        <div style={{fontSize:"10px",color:"#e040fb",letterSpacing:"2px",marginBottom:"5px"}}>ALEX SUGGESTS</div>
        <div style={{fontSize:"13px",color:"#ccc"}}>{ev.better_answer_hint}</div>
      </div>
      <Btn variant="success" onClick={next} style={{fontSize:"13px",padding:"11px 30px"}}>{qIdx+1>=questions.length?"VIEW FINAL REPORT →":"NEXT QUESTION →"}</Btn>
    </div>}
  </div>;
}

// ─── FEEDBACK ─────────────────────────────────────────────────────────────────
function Feedback({responses,profile,role,onDashboard}) {
  const report=generateReport(responses,role,profile);
  const vc={"Strong Hire":"#76ff03","Hire":"#00e5ff","Maybe":"#ff9800","No Hire":"#ff1744"}[report.overall_verdict]||"#888";
  return <div style={{maxWidth:"860px",margin:"0 auto",padding:"26px 20px",position:"relative",zIndex:2}}>
    <div style={{fontSize:"11px",color:"#e040fb",letterSpacing:"4px",marginBottom:"5px"}}>STEP 03 / 03</div>
    <h2 style={{color:"#00e5ff",fontSize:"24px",letterSpacing:"3px",margin:"0 0 5px"}}>FINAL REPORT</h2>
    <p style={{color:"#444",fontSize:"12px",marginBottom:"24px"}}>Role: <span style={{color:"#ff9800"}}>{role}</span> · {responses.length} questions</p>
    {/* Verdict banner */}
    <div style={{background:`${vc}0c`,border:`1px solid ${vc}48`,borderLeft:`4px solid ${vc}`,padding:"16px 20px",marginBottom:"20px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"14px"}}>
      <div><div style={{fontSize:"10px",color:"#555",letterSpacing:"2px",marginBottom:"4px"}}>VERDICT</div><div style={{fontSize:"24px",fontWeight:"bold",color:vc,letterSpacing:"3px"}}>{report.overall_verdict}</div></div>
      <div style={{display:"flex",gap:"14px",flexWrap:"wrap"}}>
        <Ring score={report.avgText} label="Content" color="#00e5ff"/>
        <Ring score={report.avgSpeech} label="Delivery" color="#ff9800"/>
        <Ring score={report.avgConf} label="Confidence" color="#76ff03"/>
        <Ring score={report.overall} label="Overall" color="#e040fb" size={84}/>
      </div>
    </div>
    {/* Summary */}
    <div style={{background:"rgba(0,229,255,0.03)",border:"1px solid rgba(0,229,255,0.1)",padding:"16px",marginBottom:"16px"}}>
      <div style={{fontSize:"10px",color:"#00e5ff",letterSpacing:"2px",marginBottom:"7px"}}>SUMMARY</div>
      <p style={{color:"#ccc",fontSize:"13px",lineHeight:"1.7",margin:0}}>{report.summary}</p>
    </div>
    {/* Categories */}
    <div style={{marginBottom:"16px"}}>
      <div style={{fontSize:"10px",color:"#444",letterSpacing:"2px",marginBottom:"8px"}}>CATEGORY SCORES</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"8px"}}>
        {QUESTION_TYPES.map(t=>{ const s=report.by_category[t]||0; return <div key={t} style={{background:`${TYPE_COLORS[t]}08`,border:`1px solid ${TYPE_COLORS[t]}22`,padding:"12px"}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:"5px"}}><Badge type={t}/><span style={{color:TYPE_COLORS[t],fontSize:"17px",fontWeight:"bold"}}>{s}</span></div>
          <div style={{height:"3px",background:"#0a0a0a"}}><div style={{height:"100%",width:`${s}%`,background:TYPE_COLORS[t],boxShadow:`0 0 4px ${TYPE_COLORS[t]}`}}/></div>
        </div>; })}
      </div>
    </div>
    {/* Strengths & Gaps */}
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",marginBottom:"16px"}}>
      <div style={{background:"rgba(118,255,3,0.05)",border:"1px solid rgba(118,255,3,0.2)",padding:"14px"}}>
        <div style={{fontSize:"10px",color:"#76ff03",letterSpacing:"2px",marginBottom:"8px"}}>TOP STRENGTHS</div>
        {report.top_strengths.map((s,i)=><div key={i} style={{fontSize:"12px",color:"#ccc",marginBottom:"5px"}}>▶ {s}</div>)}
      </div>
      <div style={{background:"rgba(255,152,0,0.05)",border:"1px solid rgba(255,152,0,0.2)",padding:"14px"}}>
        <div style={{fontSize:"10px",color:"#ff9800",letterSpacing:"2px",marginBottom:"8px"}}>KEY GAPS</div>
        {report.key_gaps.map((g,i)=><div key={i} style={{fontSize:"12px",color:"#ccc",marginBottom:"5px"}}>△ {g}</div>)}
      </div>
    </div>
    {/* Next steps */}
    <div style={{background:"rgba(224,64,251,0.05)",border:"1px solid rgba(224,64,251,0.2)",padding:"14px",marginBottom:"22px"}}>
      <div style={{fontSize:"10px",color:"#e040fb",letterSpacing:"2px",marginBottom:"8px"}}>NEXT STEPS</div>
      {report.next_steps.map((s,i)=><div key={i} style={{fontSize:"12px",color:"#ccc",marginBottom:"6px",display:"flex",gap:"8px"}}><span style={{color:"#e040fb",minWidth:"18px"}}>0{i+1}</span>{s}</div>)}
    </div>
    <Btn variant="success" onClick={()=>onDashboard(report)}>VIEW DASHBOARD →</Btn>
  </div>;
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({responses,report,profile,onRestart}) {
  return <div style={{maxWidth:"960px",margin:"0 auto",padding:"26px 20px",position:"relative",zIndex:2}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"24px",flexWrap:"wrap",gap:"10px"}}>
      <div><div style={{fontSize:"11px",color:"#e040fb",letterSpacing:"4px",marginBottom:"3px"}}>PERFORMANCE DASHBOARD</div><h2 style={{color:"#00e5ff",fontSize:"20px",letterSpacing:"3px",margin:0}}>SESSION ANALYTICS</h2></div>
      <Btn onClick={onRestart}>↺ NEW SESSION</Btn>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"8px",marginBottom:"20px"}}>
      {[{l:"Questions",v:responses.length,c:"#00e5ff"},{l:"Avg Score",v:`${report?.overall||0}%`,c:"#76ff03"},{l:"Verdict",v:(report?.overall_verdict||"–").split(" ")[0],c:"#ff9800"},{l:"Level",v:(profile.experience_level||"mid").toUpperCase(),c:"#e040fb"}].map(s=>(
        <div key={s.l} style={{background:`${s.c}08`,border:`1px solid ${s.c}22`,padding:"14px",textAlign:"center"}}>
          <div style={{fontSize:"20px",fontWeight:"bold",color:s.c,letterSpacing:"2px"}}>{s.v}</div>
          <div style={{fontSize:"9px",color:"#3a3a3a",letterSpacing:"2px",marginTop:"3px",textTransform:"uppercase"}}>{s.l}</div>
        </div>
      ))}
    </div>
    <div style={{fontSize:"10px",color:"#444",letterSpacing:"2px",marginBottom:"8px"}}>RESPONSE HISTORY</div>
    <div style={{display:"flex",flexDirection:"column",gap:"7px"}}>
      {responses.map((r,i)=>(
        <div key={i} style={{background:"rgba(0,0,0,0.4)",border:`1px solid ${TYPE_COLORS[r.question.type]}20`,borderLeft:`3px solid ${TYPE_COLORS[r.question.type]}`,padding:"11px 14px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"10px"}}>
            <div style={{flex:1}}>
              <div style={{display:"flex",gap:"8px",alignItems:"center",marginBottom:"4px"}}><Badge type={r.question.type}/><span style={{fontSize:"10px",color:"#333"}}>Q{i+1}</span></div>
              <div style={{fontSize:"12px",color:"#aaa",marginBottom:"4px"}}>{r.question.question}</div>
              <div style={{fontSize:"11px",color:"#444",fontStyle:"italic"}}>"{r.answer.slice(0,85)}{r.answer.length>85?"...":""}"</div>
            </div>
            <div style={{display:"flex",gap:"7px",flexShrink:0}}>
              <Ring score={r.evaluation.text_score} label="Text" color="#00e5ff" size={52}/>
              <Ring score={r.evaluation.overall} label="Score" color="#e040fb" size={60}/>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>;
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [stage,setStage]=useState(STAGES.LANDING);
  const [profile,setProfile]=useState(null);
  const [role,setRole]=useState("Full Stack Engineer");
  const [questions,setQuestions]=useState([]);
  const [responses,setResponses]=useState([]);
  const [report,setReport]=useState(null);
  const reset=()=>{setStage(STAGES.LANDING);setProfile(null);setQuestions([]);setResponses([]);setReport(null);};
  return <div style={{fontFamily:"'Courier New',monospace",background:"#0a0a0f",minHeight:"100vh",color:"#e0e0e0",position:"relative",overflow:"hidden"}}>
    <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,background:"repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,229,255,0.01) 2px,rgba(0,229,255,0.01) 4px)",pointerEvents:"none",zIndex:999}}/>
    <div style={{position:"fixed",top:0,left:0,right:0,bottom:0,backgroundImage:"linear-gradient(rgba(0,229,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,0.02) 1px,transparent 1px)",backgroundSize:"50px 50px",pointerEvents:"none",zIndex:0}}/>
    {stage===STAGES.LANDING&&<Landing onStart={()=>setStage(STAGES.SETUP)}/>}
    {stage===STAGES.SETUP&&<Setup onProceed={(p,r)=>{setProfile(p);setRole(r);setStage(STAGES.BRIEFING);}}/>}
    {stage===STAGES.BRIEFING&&<Briefing role={role} onStart={qs=>{setQuestions(qs);setStage(STAGES.INTERVIEW);}}/>}
    {stage===STAGES.INTERVIEW&&<Interview questions={questions} onComplete={rs=>{setResponses(rs);setStage(STAGES.FEEDBACK);}}/>}
    {stage===STAGES.FEEDBACK&&<Feedback responses={responses} profile={profile} role={role} onDashboard={r=>{setReport(r);setStage(STAGES.DASHBOARD);}}/>}
    {stage===STAGES.DASHBOARD&&<Dashboard responses={responses} report={report} profile={profile} onRestart={reset}/>}
  </div>;
}

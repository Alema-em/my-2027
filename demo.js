// Made-up data for the public demo. Dates move with today, and nothing is saved.
window.demoData=()=>{
 const p=n=>String(n).padStart(2,'0'),D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())},m={},st=(a,n)=>a.map((t,i)=>({t,done:i<n,on:i<n?D(i-n):''}));
 [['design','Design review',4,'','Projects'],['exam','Midterm exams',24,29,'Academics'],['fest','College fest',41,42,'Campus'],['home','Trip home',60,64,'Life']].forEach(([i,title,a,b,area])=>m['dates/'+i]={title,date:D(a),end:b===''?'':D(b),area,note:'',rest:false});
 m['phases/a']={title:'Build and apply',date:D(-6),end:D(15),note:'The app is live and ten applications are out.'};
 m['projects/a']={title:'Recipe scanner',why:'Portfolio project',status:'Active',start:'',due:D(4),steps:st(['Sketch the main screen','Read ingredients from a photo','Handle blurry pictures','Put a demo online','Write the README'],2),link:'',note:''};
 m['projects/b']={title:'Campus bus map',why:'Built with two friends',status:'Active',start:'',due:D(18),steps:st(['Collect the timetable','Draw the route map','Add live delays','Test it at the bus stop'],1),link:'',note:''};
 m['projects/c']={title:'Fest website',why:'For the college fest',status:'Active',start:D(12),due:D(41),steps:st(['Agree the pages','Build the schedule','Open registrations'],0),link:'',note:''};
 [['a','Northwind Labs','Frontend intern','Interview',-9],['b','Papertrail','Software intern','Applied',-4],['c','Copper Fern','Full stack intern','Applied',-1],['d','Tidewater Apps','Mobile intern','To apply'],['e','Lumen Works','Backend intern','To apply'],['f','Oakline','Software intern','To apply']].forEach(([i,company,role,status,s])=>m['apps/'+i]={company,role,kind:'Summer internship',status,sent:s?D(s):'',next:'',due:'',link:'',note:''});
 m['courses/a']={title:'Databases',steps:st(['Relational model','SQL joins','Normal forms','Transactions','Indexing'],3),feel:'Okay',note:''};
 m['courses/b']={title:'Computer networks',steps:st(['Layers','TCP and UDP','Routing','Congestion control'],1),feel:'Shaky',note:''};
 m['tasks/a']={title:'Email the lab about a visit',due:D(6),area:'Academics',note:'',done:false};m['tasks/b']={title:'Return library books',due:D(-2),area:'Life',note:'',done:true,doneOn:D(-2)};
 [4200,5100,3900,6400,5600,7000].forEach((n,i)=>m['steps/'+D(i-6)]={date:D(i-6),n});
 [['Strength A',-6,32],['Strength B',-4,35],['Strength A',-2,34]].forEach(([name,a,mins],i)=>m['moves/'+i]={kind:'Gym or strength',name,date:D(a),mins,note:'',ex:{'Goblet squat':8+i}});m['moves/w']={kind:'Walk',date:D(-1),mins:25,note:''};
 [[-5,'Finally got the photo reader working. Walked home the long way and called my sister.'],[-2,'Slow day. Returned the library books, did my workout and slept early.'],[-1,'Applied to Copper Fern. The bus map looks like a real map now.']].forEach(([a,text],i)=>m['talks/'+i]={date:D(a),at:'21:10',text,did:[],heavy:false});
 return m};

function createStore(start){
let list=[...start];
return{
all:()=>[...list],
save(emp,old){
const[name,id,role,dept]=emp;
if(emp.some(v=>!v))throw new Error("Fill in all four fields");
if(!/^[A-Za-z .]{2,40}$/.test(name))throw new Error("Name must be 2 to 40 letters");
if(!/^[A-Za-z0-9]{3,10}$/.test(id))throw new Error("Employee ID must be 3 to 10 letters or numbers");
if(!/^[A-Za-z .]{2,40}$/.test(role))throw new Error("Role must be 2 to 40 letters");
if(old&&!list.some(e=>e[1]===old))throw new Error("Employee not found");
if(list.some(e=>e[1]!==old&&e[1].toLowerCase()===emp[1].toLowerCase()))throw new Error("Employee ID already exists");
list=old?list.map(e=>e[1]===old?emp:e):[...list,emp];
},
remove(id){
if(!list.some(e=>e[1]===id))throw new Error("Employee not found");
list=list.filter(e=>e[1]!==id);
}
};
}
const store=createStore([["Anitha","FSM01","Developer","Engineering"],["Karthik","FSM02","Designer","Creative"],["Meena","FSM03","HR Lead","HR"],["Ravi","FSM04","Sales Executive","Sales"],["Divya","FSM05","Accountant","Finance"]]);
const $=id=>document.getElementById(id);
const clean=t=>t.replace(/[&<>"]/g,c=>"&#"+c.charCodeAt(0)+";");
let up=false,editing=null;
function render(){
const k=$("by").value;
const list=k==="r"?store.all():store.all().sort((a,b)=>a[k].localeCompare(b[k])||a[0].localeCompare(b[0]));
if(!up)list.reverse();
const text=$("search").value.trim().toLowerCase();
const shown=list.filter(e=>e[0].toLowerCase().includes(text)||e[1].toLowerCase().includes(text));
$("total").textContent="Total employees: "+list.length;
$("rows").innerHTML=shown.map(e=>{const[n,id,role,dept]=e.map(clean);return`<tr><td>${n}</td><td>${id}</td><td>${role}</td><td>${dept}</td><td><button data-edit="${id}">Edit</button> <button data-del="${id}">Delete</button></td></tr>`}).join("")||'<tr><td colspan="5">No matching employees</td></tr>';
}
function notify(text,isError){
$("msg").textContent=text;
$("msg").className=isError?"error":"";
}
function openForm(emp){
editing=emp?emp[1]:null;
$("form").reset();
$("err").textContent="";
$("heading").textContent=emp?"Edit employee":"Add employee";
if(emp)["n","id","role","dept"].forEach((f,i)=>$("form").elements[f].value=emp[i]);
if(emp){$("box").scrollIntoView({behavior:"smooth"});$("form").elements.n.focus()}
}
$("cancel").onclick=()=>openForm();
$("form").onsubmit=ev=>{
ev.preventDefault();
const emp=["n","id","role","dept"].map(f=>$("form").elements[f].value.trim());
try{
store.save(emp,editing);
notify(editing?"Employee updated":"Employee added");
openForm();
render();
}catch(error){$("err").textContent=error.message;notify("Employee not saved",true)}
};
function handleAction(ev){
const{edit,del}=ev.target.dataset;
try{
if(edit)openForm(store.all().find(e=>e[1]===edit));
if(del){
store.remove(del);
if(del===editing)openForm();
render();
notify("Employee deleted");
}
}catch(error){notify(error.message,true)}
}
$("rows").onclick=handleAction;
function showDirection(){$("dir").textContent=up?"Ascending ▲":"Descending ▼"}
$("by").onchange=()=>{up=$("by").value!=="r";showDirection();render()};
$("dir").onclick=()=>{up=!up;showDirection();render()};
render();
$("search").oninput=render;
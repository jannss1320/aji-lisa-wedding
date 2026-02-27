const supabaseUrl = "https://tbszhvlzuihbfltusoja.supabase.co";
const supabaseKey = "sb_publishable_oTN7UUC-pKLu9I2oagNNzw_3cIoDiAQ";
const supabase = window.supabase.createClient(https://tbszhvlzuihbfltusoja.supabase.co, sb_publishable_oTN7UUC-pKLu9I2oagNNzw_3cIoDiAQ);

// Countdown
const countDate = new Date("Aug 20, 2026 10:00:00").getTime();
setInterval(()=>{
const now = new Date().getTime();
const distance = countDate-now;
const d=Math.floor(distance/(1000*60*60*24));
const h=Math.floor((distance%(1000*60*60*24))/(1000*60*60));
const m=Math.floor((distance%(1000*60*60))/(1000*60));
const s=Math.floor((distance%(1000*60))/1000);
document.getElementById("countdown").innerHTML=
d+" Hari "+h+" Jam "+m+" Menit "+s+" Detik";
},1000);

// RSVP Submit
document.getElementById("rsvpForm").addEventListener("submit", async (e)=>{
e.preventDefault();

const name=document.getElementById("name").value;
const status=document.getElementById("status").value;

await supabase.from("rsvp").insert([{name,status}]);

loadGuestbook();
});

// Load Guestbook
async function loadGuestbook(){
const {data}=await supabase.from("rsvp").select("*").order("id",{ascending:false});

document.getElementById("guestbook").innerHTML="";
let hadir=0;

data.forEach(item=>{
if(item.status==="Hadir") hadir++;
document.getElementById("guestbook").innerHTML+=
`<p>${item.name} - ${item.status}</p>`;
});

document.getElementById("hadirCount").innerText=hadir;
}

loadGuestbook();
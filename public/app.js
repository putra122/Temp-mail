function generate(){
  const email = "user"+Date.now()+"@sann404.com"
  document.getElementById("email").value = email
  loadInbox(email)
}

async function loadInbox(email){
  const res = await fetch("/api/inbox?email="+email)
  const data = await res.json()

  const box = document.getElementById("inbox")
  box.innerHTML = ""

  data.messages.forEach(msg=>{
    box.innerHTML += `
    <div style="background:#1e293b;padding:10px;margin:10px;border-radius:8px;">
      <b>${msg.subject}</b>
      <p>${msg.body}</p>
    </div>
    `
  })
}

setInterval(()=>{
  const email = document.getElementById("email").value
  if(email) loadInbox(email)
},5000)
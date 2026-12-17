const STORAGE_KEY = "pockettrack-transactions-v1";
const $ = (id) => document.getElementById(id);
let transactions = loadTransactions();
let deferredInstallPrompt = null;

function loadTransactions() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}
function money(value) {
  return new Intl.NumberFormat("en-IN", { style:"currency", currency:"INR" }).format(value);
}
function safeText(value) {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function render() {
  const income = transactions.filter(t=>t.type==="income").reduce((s,t)=>s+t.amount,0);
  const expenses = transactions.filter(t=>t.type==="expense").reduce((s,t)=>s+t.amount,0);
  $("income").textContent = money(income);
  $("expenses").textContent = money(expenses);
  $("balance").textContent = money(income-expenses);
  const filter = $("filter").value;
  const visible = transactions.filter(t=>filter==="all" || t.type===filter).sort((a,b)=>b.createdAt-a.createdAt);
  $("transactionList").innerHTML = visible.map(t => `
    <div class="transaction">
      <div class="transaction-icon">${t.type==="income"?"↙":"↗"}</div>
      <div class="transaction-info"><strong>${safeText(t.description)}</strong><small>${safeText(t.category)} · ${safeText(t.date)}</small></div>
      <span class="transaction-amount ${t.type}">${t.type==="income"?"+":"−"}${money(t.amount)}</span>
      <button class="delete-btn" type="button" data-delete="${t.id}" aria-label="Delete ${safeText(t.description)}">×</button>
    </div>`).join("");
  $("emptyState").classList.toggle("hidden", visible.length>0);
  $("recordCount").textContent = `${transactions.length} record${transactions.length===1?"":"s"}`;
}
$("transactionForm").addEventListener("submit", event => {
  event.preventDefault();
  const description = $("description").value.trim();
  const amount = Number($("amount").value);
  if (!description || !Number.isFinite(amount) || amount<=0) {
    $("formMessage").textContent = "Enter a description and a valid amount.";
    return;
  }
  transactions.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),description,amount,type:$("type").value,category:$("category").value,date:$("date").value,createdAt:Date.now()});
  saveTransactions(); render(); event.target.reset();
  $("date").value = new Date().toISOString().slice(0,10);
  $("formMessage").textContent = "Transaction saved on this device.";
});
$("filter").addEventListener("change", render);
$("transactionList").addEventListener("click", event => {
  const id = event.target.dataset.delete;
  if (!id) return;
  transactions = transactions.filter(t=>t.id!==id); saveTransactions(); render();
});
$("clearBtn").addEventListener("click", () => {
  if (!transactions.length) return;
  if (confirm("Delete all transactions stored on this device?")) { transactions=[]; saveTransactions(); render(); }
});
$("date").value = new Date().toISOString().slice(0,10);
$("todayLabel").textContent = new Intl.DateTimeFormat("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"}).format(new Date());
function updateConnection() {
  $("connection").textContent = navigator.onLine ? "● Online" : "● Offline";
  $("connection").style.color = navigator.onLine ? "#aab6c8" : "#f0c58c";
}
window.addEventListener("online",updateConnection);
window.addEventListener("offline",updateConnection);
updateConnection(); render();

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault(); deferredInstallPrompt = event; $("installBtn").hidden = false;
});
$("installBtn").addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null; $("installBtn").hidden = true;
});
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(err=>console.error("Service worker registration failed:",err)));
}
import React from "react";


export default function HistorySidebar({ history, setHistory, setUrl, setMethod, setHeaders, setBody }) {
function loadHistoryItem(item) {
setUrl(item.url);
setMethod(item.method);
setHeaders(item.headers);
setBody(item.body || "");
}


return (
<aside className="lg:col-span-1 bg-white p-4 rounded-2xl shadow-sm">
<h3 className="text-lg font-semibold mb-2">History</h3>
<button onClick={() => { setHistory([]); localStorage.removeItem("apihunter_history"); }} className="px-3 py-1 border rounded text-sm mb-3">Clear</button>
<div className="overflow-auto max-h-96">
{history.length === 0 && <div className="text-sm text-slate-500">No history yet.</div>}
{history.map((h) => (
<div key={h.id} onClick={() => loadHistoryItem(h)} className="p-2 mb-2 bg-slate-50 hover:bg-slate-100 rounded cursor-pointer">
<div className="text-sm font-medium">{h.method} {h.url}</div>
<div className="text-xs text-slate-500">{h.status} {h.statusText}</div>
</div>
))}
</div>
</aside>
);
}
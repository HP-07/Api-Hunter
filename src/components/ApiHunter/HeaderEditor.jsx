import React from "react";


export default function HeaderEditor({ headers, setHeaders }) {
function addHeaderRow() {
setHeaders((s) => [...s, { id: Date.now(), key: "", value: "" }]);
}
function updateHeader(id, field, value) {
setHeaders((s) => s.map((h) => (h.id === id ? { ...h, [field]: value } : h)));
}
function removeHeader(id) {
setHeaders((s) => s.filter((h) => h.id !== id));
}


return (
<div className="bg-slate-50 p-3 rounded-lg">
<div className="flex justify-between mb-2">
<h4 className="font-medium">Headers</h4>
<button onClick={addHeaderRow} className="px-2 py-1 border rounded text-sm">Add</button>
</div>
{headers.map((h) => (
<div key={h.id} className="flex gap-2 mb-2">
<input className="flex-1 border rounded p-1 text-sm" placeholder="Key" value={h.key} onChange={(e) => updateHeader(h.id, "key", e.target.value)} />
<input className="flex-1 border rounded p-1 text-sm" placeholder="Value" value={h.value} onChange={(e) => updateHeader(h.id, "value", e.target.value)} />
<button onClick={() => removeHeader(h.id)} className="px-2 border rounded">×</button>
</div>
))}
</div>
);
}
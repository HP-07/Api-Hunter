import React from "react";
import { prettyPrintBody } from "../../utils";


export default function BodyEditor({ body, setBody }) {
return (
<div className="bg-slate-50 p-3 rounded-lg">
<div className="flex justify-between mb-2">
<h4 className="font-medium">Body</h4>
<div className="flex gap-2">
<button onClick={() => setBody(prettyPrintBody(body))} className="px-2 py-1 border rounded text-sm">Format</button>
<button onClick={() => setBody("")} className="px-2 py-1 border rounded text-sm">Clear</button>
</div>
</div>
<textarea value={body} onChange={(e) => setBody(e.target.value)} rows={10} className="w-full border rounded p-2 font-mono text-sm" />
</div>
);
}
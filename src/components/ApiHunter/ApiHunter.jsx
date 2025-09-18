import React, { useState } from "react";
import HeaderEditor from "./HeaderEditor";
import BodyEditor from "./BodyEditor";
import ResponseViewer from "./ResponseViewer";
import HistorySidebar from "./HistorySidebar";
import { sendRequest } from "../../utils";

const ApiHunter = () => {
  const [url, setUrl] = useState("");
  const [method, setMethod] = useState("GET");
  const [headers, setHeaders] = useState([{ key: "", value: "" }]);
  const [body, setBody] = useState("");
  const [response, setResponse] = useState(null);
  const [history, setHistory] = useState([]);

  const handleSend = async () => {
    const res = await sendRequest({ url, method, headers, body });
    setResponse(res);

    setHistory([
      ...history,
      { url, method, headers, body, response: res, time: new Date() },
    ]);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
        <HistorySidebar
          history={history}
          setHistory={setHistory}
          setUrl={setUrl}
          setMethod={setMethod}
          setHeaders={setHeaders}
          setBody={setBody}
        />

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow">
            <div className="flex gap-2 mb-4">
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="border rounded px-2 py-1"
              >
                <option>GET</option>
                <option>POST</option>
                <option>PUT</option>
                <option>DELETE</option>
                <option>PATCH</option>
              </select>
              <input
                type="text"
                placeholder="Enter API URL"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 border rounded px-2 py-1"
              />
              <button
                onClick={handleSend}
                className="bg-blue-500 text-white px-4 py-1 rounded"
              >
                Send
              </button>
            </div>

            <HeaderEditor headers={headers} setHeaders={setHeaders} />
            <BodyEditor body={body} setBody={setBody} />
          </div>

          <ResponseViewer response={response} />
        </div>
      </div>
    </div>
  );
};

export default ApiHunter;

import React from "react";
import { copyToClipboard, prettyPrintBody } from "../../utils";

const ResponseViewer = ({ response }) => {
  if (!response) return null;

  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h3 className="font-bold mb-4">Response</h3>
      {response.error ? (
        <div className="text-red-500">{response.error}</div>
      ) : (
        <div>
          <div className="mb-2">
            <strong>Status:</strong> {response.status} {response.statusText}
          </div>
          <button
            onClick={() => copyToClipboard(response.body)}
            className="bg-gray-200 px-2 py-1 rounded mb-2"
          >
            Copy Body
          </button>
          <pre className="bg-gray-100 p-3 rounded overflow-x-auto text-sm">
            {prettyPrintBody(response.body)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default ResponseViewer;

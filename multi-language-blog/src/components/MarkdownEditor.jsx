import { useState } from "react";
import ReactMarkdown from "react-markdown";

function MarkdownEditor() {
  const [text, setText] = useState("# Write Blog");

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border p-4 h-96"
      />

      <div className="border p-4">
        <ReactMarkdown>{text}</ReactMarkdown>
      </div>
    </div>
  );
}

export default MarkdownEditor;
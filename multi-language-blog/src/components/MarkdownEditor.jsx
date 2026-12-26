
import React, { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";

const MarkdownEditor = () => {
  const [content, setContent] = useState(
    "# My Blog Editor\n\nStart writing your blog here..."
  );

  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    const words = content.trim()
      ? content.trim().split(/\s+/).length
      : 0;

    setWordCount(words);
    setCharCount(content.length);
  }, [content]);

  const handleContentChange = (event) => {
    setContent(event.target.value);
  };

  const clearEditor = () => {
    setContent("");
  };

  const insertMarkdown = (syntax) => {
    setContent((previous) => previous + syntax);
  };

  return (
    <section className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row
          justify-between items-center mb-6 gap-4">

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Markdown Blog Editor
            </h1>
            <p className="text-gray-500 mt-2">
              Write, edit and preview your blog content.
            </p>
          </div>

          <button
            onClick={clearEditor}
            className="bg-red-500 hover:bg-red-600
            text-white px-5 py-2 rounded-lg"
          >
            Clear Content
          </button>
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-lg shadow-sm
          p-3 flex flex-wrap gap-2 mb-4">

          <button
            onClick={() => insertMarkdown("**Bold Text**")}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Bold
          </button>

          <button
            onClick={() => insertMarkdown("*Italic Text*")}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Italic
          </button>

          <button
            onClick={() => insertMarkdown("\n## Heading\n")}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Heading
          </button>

          <button
            onClick={() => insertMarkdown("\n- List Item\n")}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            List
          </button>

          <button
            onClick={() => insertMarkdown("\n[Link Text](https://example.com)\n")}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Link
          </button>

          <button
            onClick={() => insertMarkdown("\n> Quote Text\n")}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Quote
          </button>
        </div>

        {/* Editor and Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Editor Section */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">

            <div className="bg-blue-600 text-white px-5 py-3">
              <h2 className="text-lg font-semibold">
                Write Your Content
              </h2>
            </div>

            <textarea
              value={content}
              onChange={handleContentChange}
              placeholder="Start writing your blog..."
              spellCheck="false"
              className="w-full h-[500px] p-5 outline-none
              resize-none font-mono text-sm leading-7
              text-gray-800"
            />

            <div className="border-t px-5 py-3 flex
              justify-between text-sm text-gray-500">

              <span>Words: {wordCount}</span>
              <span>Characters: {charCount}</span>
            </div>
          </div>

          {/* Preview Section */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">

            <div className="bg-green-600 text-white px-5 py-3">
              <h2 className="text-lg font-semibold">
                Live Preview
              </h2>
            </div>

            <div className="p-6 h-[500px] overflow-y-auto
              prose prose-blue max-w-none">

              <ReactMarkdown>
                {content}
              </ReactMarkdown>

            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          Markdown Editor | Built with React.js and Tailwind CSS
        </div>

      </div>
    </section>
  );
};

export default MarkdownEditor;

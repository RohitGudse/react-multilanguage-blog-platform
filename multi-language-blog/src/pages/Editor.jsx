import Navbar from "../components/Navbar";
import MarkdownEditor from "../components/MarkdownEditor";

function Editor() {
  return (
    <>
      <Navbar />

      <div className="p-6">
        <MarkdownEditor />
      </div>
    </>
  );
}

export default Editor;
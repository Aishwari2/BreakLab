import CodeMirror, { EditorView, EditorState } from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { fitsSource } from "../session";
const extensions = [
  javascript(),
  EditorView.lineWrapping,
  EditorView.contentAttributes.of({ "aria-label": "JavaScript draft" }),
];
export default function Editor({
  value,
  onChange,
  onLimit,
}: {
  value: string;
  onChange: (s: string) => void;
  onLimit: () => void;
}) {
  return (
    <CodeMirror
      indentWithTab={false}
      value={value}
      onChange={onChange}
      extensions={[
        ...extensions,
        EditorState.changeFilter.of((t) => {
          if (!t.docChanged || fitsSource(t.newDoc.toString())) return true;
          queueMicrotask(onLimit);
          return false;
        }),
      ]}
    />
  );
}

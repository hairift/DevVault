import CodeMirror, { EditorView } from "@uiw/react-codemirror";
import { json } from "@codemirror/lang-json";
import { javascript } from "@codemirror/lang-javascript";
import { markdown } from "@codemirror/lang-markdown";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { useMemo } from "react";
import { gunakan } from "./ruang";
export default function Editor({
  nilai,
  ubah,
  id,
}: {
  nilai: string;
  ubah?: (s: string) => void;
  id: number;
}) {
  const { p } = gunakan();
  const ekstensi = useMemo(
    () => [
      EditorView.lineWrapping,
      EditorView.contentAttributes.of({
        "aria-label": ubah ? "Masukan" : "Hasil",
      }),
      ...(id <= 15
        ? [json()]
        : [73, 74].includes(id)
          ? [markdown()]
          : [64, 75, 95].includes(id)
            ? [html()]
            : id === 76
              ? [css()]
              : id === 77 || id === 78
                ? [javascript({ typescript: true })]
                : []),
    ],
    [id, !!ubah],
  );
  return (
    <CodeMirror
      value={nilai}
      readOnly={!ubah}
      onChange={ubah}
      placeholder={ubah ? "Tempel data atau pilih Contoh…" : ""}
      theme={p.terang ? "light" : "dark"}
      extensions={ekstensi}
      height="100%"
      basicSetup={{ autocompletion: false, highlightActiveLine: !!ubah }}
    />
  );
}

"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  BlockTypeSelect,
  BoldItalicUnderlineToggles,
  CodeToggle,
  CreateLink,
  DiffSourceToggleWrapper,
  InsertCodeBlock,
  InsertImage,
  InsertTable,
  InsertThematicBreak,
  ListsToggle,
  MDXEditor,
  type MDXEditorMethods,
  type MDXEditorProps,
  type RealmPlugin,
  Separator,
  StrikeThroughSupSubToggles,
  UndoRedo,
  codeBlockPlugin,
  codeMirrorPlugin,
  diffSourcePlugin,
  headingsPlugin,
  imagePlugin,
  linkDialogPlugin,
  linkPlugin,
  listsPlugin,
  markdownShortcutPlugin,
  quotePlugin,
  tablePlugin,
  thematicBreakPlugin,
  toolbarPlugin,
} from "@mdxeditor/editor";
import "@mdxeditor/editor/style.css";
import "./editor.css";
import { translate } from "./labels";

const CODE_LANGUAGES = {
  "": "Teks biasa",
  bash: "Bash",
  sh: "Shell",
  css: "CSS",
  docker: "Dockerfile",
  go: "Go",
  html: "HTML",
  js: "JavaScript",
  json: "JSON",
  jsx: "JSX",
  markdown: "Markdown",
  php: "PHP",
  python: "Python",
  sql: "SQL",
  ts: "TypeScript",
  tsx: "TSX",
  yaml: "YAML",
};

/** Keeps saved Markdown close to how the existing articles are written. */
const MARKDOWN_OPTIONS: MDXEditorProps["toMarkdownOptions"] = {
  bullet: "-",
  emphasis: "*",
  strong: "*",
  rule: "-",
  fence: "`",
  fences: true,
  listItemIndent: "one",
  resourceLink: false,
};

function editorPlugins(uploadImage?: (file: File) => Promise<string>): RealmPlugin[] {
  return [
    headingsPlugin({ allowedHeadingLevels: [2, 3, 4] }),
    listsPlugin(),
    quotePlugin(),
    // Auto-linking also rewrites addresses inside inline code. The site links bare URLs by itself.
    linkPlugin({ disableAutoLink: true }),
    linkDialogPlugin(),
    imagePlugin({ imageUploadHandler: uploadImage, disableImageResize: true }),
    tablePlugin(),
    thematicBreakPlugin(),
    codeBlockPlugin({ defaultCodeBlockLanguage: "" }),
    codeMirrorPlugin({ codeBlockLanguages: CODE_LANGUAGES }),
    markdownShortcutPlugin(),
    diffSourcePlugin({ viewMode: "rich-text" }),
    toolbarPlugin({
      toolbarContents: () => (
        <DiffSourceToggleWrapper options={["rich-text", "source"]}>
          <UndoRedo />
          <Separator />
          <BlockTypeSelect />
          <Separator />
          <BoldItalicUnderlineToggles options={["Bold", "Italic"]} />
          <StrikeThroughSupSubToggles options={["Strikethrough"]} />
          <CodeToggle />
          <Separator />
          <ListsToggle />
          <Separator />
          <CreateLink />
          <InsertImage />
          <InsertTable />
          <InsertCodeBlock />
          <InsertThematicBreak />
        </DiffSourceToggleWrapper>
      ),
    }),
  ];
}

interface EditorProps {
  value: string;
  onChange: (markdown: string) => void;
  uploadImage: (file: File) => Promise<string>;
  readOnly: boolean;
  dark: boolean;
}

export default function Editor({ value, onChange, uploadImage, readOnly, dark }: EditorProps) {
  const editorRef = useRef<MDXEditorMethods>(null);
  /** Last text that went in or out of the editor, so outside changes can be told apart. */
  const currentRef = useRef(value);
  const plugins = useMemo(() => editorPlugins(uploadImage), [uploadImage]);

  // The form can replace the text, for example when an older version is restored.
  useEffect(() => {
    if (value === currentRef.current) return;
    currentRef.current = value;
    editorRef.current?.setMarkdown(value);
  }, [value]);

  return (
    <MDXEditor
      ref={editorRef}
      className={`content-editor${dark ? " dark-theme" : ""}`}
      contentEditableClassName="content-editor__text"
      markdown={value}
      onChange={(markdown, isInitialCleanup) => {
        // Opening an article must not count as editing it.
        if (isInitialCleanup) return;
        currentRef.current = markdown;
        onChange(markdown);
      }}
      placeholder="Mulai menulis di sini…"
      plugins={plugins}
      readOnly={readOnly}
      spellCheck={false}
      // Articles have no raw HTML, and text such as "<10 ms" would otherwise fail to load.
      suppressHtmlProcessing
      toMarkdownOptions={MARKDOWN_OPTIONS}
      translation={translate}
    />
  );
}

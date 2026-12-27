"use client";

import dynamic from "next/dynamic";
import { useCallback } from "react";
import {
  FieldDescription,
  FieldError,
  FieldLabel,
  useConfig,
  useField,
  useLocale,
  useTheme,
} from "@payloadcms/ui";
import type { TextareaFieldClientComponent } from "payload";

const Editor = dynamic(() => import("./editor"), {
  ssr: false,
  loading: () => <p>Memuat editor…</p>,
});

/** Visual editor for the article text. The value it saves is still plain Markdown. */
const ContentEditor: TextareaFieldClientComponent = ({ field, path: givenPath, readOnly, validate }) => {
  const { config } = useConfig();
  const { theme } = useTheme();
  const { code: locale } = useLocale();
  const required = field.required;
  const { value, setValue, showError, path, disabled } = useField<string>({
    potentiallyStalePath: givenPath,
    validate: useCallback(
      (text: unknown, options: object) =>
        validate?.(text as string, { ...options, required } as Parameters<typeof validate>[1]) ?? true,
      [validate, required],
    ),
  });

  const mediaUrl = `${config.routes.api}/media`;
  const uploadImage = useCallback(
    async (file: File) => {
      const body = new FormData();
      body.append("file", file);
      // The alt text of the image in the article is typed in the dialog. This one names the file.
      body.append("_payload", JSON.stringify({ alt: file.name.replace(/\.[^.]+$/, "") }));
      const response = await fetch(mediaUrl, { method: "POST", body, credentials: "include" });
      if (!response.ok) throw new Error(`Upload failed with status ${response.status}`);
      const { doc } = (await response.json()) as { doc: { url: string } };
      return encodeURI(decodeURI(doc.url));
    },
    [mediaUrl],
  );

  return (
    <div className={`field-type textarea${showError ? " error" : ""}`}>
      <FieldLabel label={field.label} localized={field.localized} path={path} required={required} />
      <div className="field-type__wrap">
        <FieldError path={path} showError={showError} />
        <Editor
          key={locale}
          value={value ?? ""}
          onChange={setValue}
          uploadImage={uploadImage}
          readOnly={Boolean(readOnly || disabled)}
          dark={theme === "dark"}
        />
      </div>
      <FieldDescription description={field.admin?.description} path={path} />
    </div>
  );
};

export default ContentEditor;

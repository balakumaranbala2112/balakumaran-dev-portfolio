import { useState, useEffect, useRef } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-css";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-json";
import "prismjs/components/prism-http";
import { FaCheck, FaCopy, FaCircleInfo, FaLightbulb, FaTriangleExclamation } from "react-icons/fa6";

export function Pre({ children }) {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef(null);

  const codeElement =
    children && typeof children === "object" && "props" in children
      ? children
      : null;

  const className = codeElement?.props?.className || "";
  const langMatch = /language-(\w+)/.exec(className);
  const language = langMatch ? langMatch[1] : "text";
  const rawCode =
    typeof codeElement?.props?.children === "string"
      ? codeElement.props.children.trimEnd()
      : "";

  useEffect(() => {
    if (codeRef.current && language !== "text") {
      Prism.highlightElement(codeRef.current);
    }
  }, [rawCode, language]);

  const handleCopy = async () => {
    if (!rawCode) return;
    try {
      await navigator.clipboard.writeText(rawCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="art-codeblock">
      <div className="art-codeblock__bar">
        <span className="art-codeblock__lang">{language}</span>
        <button
          type="button"
          className="art-codeblock__copy"
          onClick={handleCopy}
          aria-label={copied ? "Copied code" : "Copy code to clipboard"}
        >
          {copied ? (
            <>
              <FaCheck aria-hidden="true" /> Copied
            </>
          ) : (
            <>
              <FaCopy aria-hidden="true" /> Copy
            </>
          )}
        </button>
      </div>
      <pre className={className}>
        <code ref={codeRef} className={className}>
          {rawCode || children}
        </code>
      </pre>
    </div>
  );
}

const CALLOUT_ICONS = {
  note: <FaCircleInfo aria-hidden="true" />,
  tip: <FaLightbulb aria-hidden="true" />,
  warning: <FaTriangleExclamation aria-hidden="true" />,
};

export function Callout({ type = "note", title, children }) {
  return (
    <aside className={`art-callout art-callout--${type}`}>
      <div className="art-callout__head">
        <span className="art-callout__icon">
          {CALLOUT_ICONS[type] || CALLOUT_ICONS.note}
        </span>
        {title && <strong className="art-callout__title">{title}</strong>}
      </div>
      <div className="art-callout__body">{children}</div>
    </aside>
  );
}

export function Figure({ src, alt, caption }) {
  return (
    <figure className="art-figure">
      <div className="art-figure__media">
        <img src={src} alt={alt || ""} loading="lazy" />
      </div>
      {caption && <figcaption className="art-figure__caption">{caption}</figcaption>}
    </figure>
  );
}

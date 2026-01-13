import { useEffect, useState } from "react";
import {
  ContentState,
  convertFromHTML,
  Editor,
  EditorState,
  RichUtils,
} from "draft-js";
import { stateToHTML } from "draft-js-export-html";
import {
  faBold,
  faItalic,
  faListOl,
  faListUl,
  faUnderline,
} from "@fortawesome/free-solid-svg-icons";
import "draft-js/dist/Draft.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

enum InlineStyle {
  "Bold",
  "Italic",
  "Underline",
  "Ordered List",
  "Unordered List",
}

const iconsMap = [
  {
    id: InlineStyle.Bold,
    icon: faBold,
  },
  {
    id: InlineStyle.Italic,
    icon: faItalic,
  },
  {
    id: InlineStyle.Underline,
    icon: faUnderline,
  },
  {
    id: InlineStyle["Ordered List"],
    icon: faListOl,
  },
  {
    id: InlineStyle["Unordered List"],
    icon: faListUl,
  },
];

type IS = keyof typeof InlineStyle;

interface LayoutHtmlInputProps {
  onChange: (e: string) => void;
  value: string | undefined;
}

export const AdminHtmlInput = ({ value, onChange }: LayoutHtmlInputProps) => {
  const [editorState, setEditorState] = useState(EditorState.createEmpty());

  useEffect(() => {
    if (toHtml(editorState) === value) {
      return;
    }
    const blocksFromHTML = convertFromHTML(value ?? "");
    const content = ContentState.createFromBlockArray(
      blocksFromHTML.contentBlocks,
      blocksFromHTML.entityMap,
    );
    setEditorState(EditorState.createWithContent(content));
  }, [value]);

  function toHtml(state: EditorState): string {
    return stateToHTML(state.getCurrentContent());
  }

  const onInlineStyleClick = (style: IS) => {
    let state: EditorState;
    switch (style) {
      case "Ordered List":
        state = RichUtils.toggleBlockType(editorState, "ordered-list-item");
        break;
      case "Unordered List":
        state = RichUtils.toggleBlockType(editorState, "unordered-list-item");
        break;
      default:
        state = RichUtils.toggleInlineStyle(editorState, style.toUpperCase());
        break;
    }
    setEditorState(state);
    onChange(toHtml(state));
  };

  function contentChanged(es: EditorState): void {
    onChange(toHtml(es));
    setEditorState(es);
  }

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2 border-b border-gray-300 py-3 px-1 w-full">
        {(Object.keys(InlineStyle) as Array<IS>)
          .filter((k) => Number.isNaN(Number(k)))
          .map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => onInlineStyleClick(key)}
            >
              <FontAwesomeIcon
                icon={
                  iconsMap.find((i) => InlineStyle[i.id] === key)?.icon ??
                  faBold
                }
                className="w-4 h-4"
              />
            </button>
          ))}
      </div>
      <div className="py-4 px-1">
        <Editor
          editorState={editorState}
          onChange={(es: any) => contentChanged(es)}
        />
      </div>
    </div>
  );
};

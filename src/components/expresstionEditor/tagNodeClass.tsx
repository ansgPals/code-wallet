import type { ReactElement } from "react";

import { DecoratorNode } from "lexical";
import type { EditorConfig, LexicalEditor, NodeKey } from "lexical";
import type { SerializedTagNode } from "@/types";
import TagComponent from "@/components/expresstionEditor/expressiontComponents/TagComponent";

export default class TagNode extends DecoratorNode<ReactElement> {
  __id: string;
  __label: string;

  static getType() {
    return "tag";
  }

  static clone(node: TagNode) {
    return new TagNode(node.__id, node.__label, node.__key);
  }

  constructor(id: string, label: string, key?: NodeKey) {
    super(key);
    this.__id = id;
    this.__label = label;
  }

  createDOM(): HTMLElement {
    const span = document.createElement("span");
    span.className = "tag";
    // span.textContent = this.__label;
    return span;
  }

  updateDOM(): false {
    return false;
  }

  decorate(editor: LexicalEditor, config: EditorConfig): ReactElement {
    void editor;
    void config;
    return <TagComponent label={this.__label} id={this.__id} />;
  }

  exportJSON(): SerializedTagNode {
    return {
      type: "tag",
      id: this.__id,
      label: this.__label,
      version: 1,
    };
  }

  static importJSON(json: SerializedTagNode) {
    return new TagNode(json.id, json.label);
  }

  isInline() {
    return true;
  }

  isIsolated() {
    return true; // 커서 진입 방지
  }

  isKeyboardSelectable() {
    return true;
  }

  getId(): string {
    return this.__id;
  }

  getLabel(): string {
    return this.__label;
  }
}

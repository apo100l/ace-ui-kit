import { dismissible } from './dismissible';

export interface InitOptions {
  /** Root to scan for `data-ak-*` behaviours. Defaults to `document`. */
  root?: ParentNode;
}

/**
 * Wires every declarative `data-ak-*` behaviour inside `root`.
 * Safe to call repeatedly (e.g. after injecting HTML): each behaviour marks nodes it has bound.
 */
export function init({ root = document }: InitOptions = {}): void {
  dismissible(root);
}

import { dialogs } from './dialog';
import { dismissible } from './dismissible';
import { menus } from './menu';
import { sidebar } from './sidebar';
import { steppers } from './stepper';
import { tabs } from './tabs';

export interface InitOptions {
  /** Root to scan for `data-ak-*` behaviours. Defaults to `document`. */
  root?: ParentNode;
}

/**
 * Wires every kit behaviour: dialogs, menus, tabs, steppers, the sidebar drawer, dismissible alerts.
 * Handlers are delegated and bound once; calling again (e.g. after injecting HTML) only prepares the
 * new markup inside `root` (roving tabindex, stepper bounds, close buttons).
 */
export function init({ root = document }: InitOptions = {}): void {
  dialogs();
  menus();
  sidebar();
  tabs(root);
  steppers(root);
  dismissible(root);
}

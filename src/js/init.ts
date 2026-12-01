import { comboboxes } from './combobox';
import { copies } from './copy';
import { dates } from './date';
import { dialogs } from './dialog';
import { dismissible } from './dismissible';
import { files } from './file';
import { menus } from './menu';
import { modeToggle } from './mode';
import { sidebar } from './sidebar';
import { steppers } from './stepper';
import { stickyTables } from './table';
import { tabs } from './tabs';
import { toastsFromDom } from './toast';
import { trends } from './trend';
import { tooltips } from './tooltip';

export interface InitOptions {
  /** Root to scan for `data-ak-*` behaviours. Defaults to `document`. */
  root?: ParentNode;
}

/**
 * Wires every kit behaviour: dialogs, menus, tabs, steppers, comboboxes (select[data-ak-combobox]), date fields, tooltips, file drop zones, the light/dark
 * toggle, the sidebar drawer, copy-to-clipboard buttons, page-sticky tables that overflow, trend charts' hover layer, dismissible alerts, and shows server-rendered [data-ak-toast] messages.
 * Handlers are delegated and bound once; calling again (e.g. after injecting HTML) only prepares the
 * new markup inside `root` (roving tabindex, stepper bounds, close buttons).
 */
export function init({ root = document }: InitOptions = {}): void {
  dialogs();
  copies();
  menus();
  sidebar();
  tooltips();
  modeToggle();
  files();
  tabs(root);
  steppers(root);
  comboboxes(root);
  dates(root);
  stickyTables(root);
  trends(root);
  dismissible(root);
  toastsFromDom(root);
}

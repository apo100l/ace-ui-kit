// `@apo100l/ace-ui-kit/compat` — JS that replaces bootstrap.js for legacy Ace / Bootstrap 3 markup.
// Its stylesheet ships separately as `@apo100l/ace-ui-kit/compat.css`.
import './scss/compat/index.scss';

import { bindAce } from './js/compat/ace';
import { bindBootstrap, upgradeTriggers } from './js/compat/bootstrap';
import { bindDrawer } from './js/compat/drawer';

export { bindAce } from './js/compat/ace';
export { bindDrawer } from './js/compat/drawer';
export { bindBootstrap, hasBootstrapJs, hideModal, showModal, showTab, toggleDropdown, upgradeTriggers } from './js/compat/bootstrap';

export interface CompatOptions {
  /** Replace bootstrap.js: dropdown / modal / tab / alert dismiss + jQuery shims. Default true. */
  bootstrap?: boolean;
  /** Ace layout behaviours: sidebar collapse, nav-list submenus, spinners. Default false. */
  ace?: boolean;
  /** The sidebar as a drawer under md, opened by .menu-toggler / [data-ak-sidebar-toggle]. Default true. */
  drawer?: boolean;
}

/**
 * Call after DOM ready. Handlers are delegated and bound once; calling again (e.g. after injecting
 * HTML) only upgrades the new markup: keyboard access for <a> triggers, spinners.
 */
export function initCompat({ bootstrap = true, ace = false, drawer = true }: CompatOptions = {}, root: ParentNode = document): void {
  if (bootstrap && bindBootstrap()) upgradeTriggers(root);
  if (ace) bindAce(root);
  if (drawer) bindDrawer();
}

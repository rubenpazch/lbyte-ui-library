import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  useEscapeKey,
  useFocusTrap,
  useOptionalUiTheme,
  type UiMessages,
  type UiTheme,
} from "@rubenpazch/shared";
import type { MenuItem } from "@rubenpazch/menu";
import SegmentedControl from "@rubenpazch/segmented-control";
import Switch from "@rubenpazch/switch";
import styles from "./AccountPanel.module.css";

interface AccountPanelProps {
  /** The row that opens it. */
  trigger: React.ReactElement;
  name: string;
  detail?: React.ReactNode;
  picture: React.ReactNode;
  items?: MenuItem[];
  onOpenProfile?: () => void;
  onSignOut?: () => void;
  signOutIcon: React.ReactNode;
  text: UiMessages["sidebar"];
  children?: React.ReactNode;
}

const GAP = 8;
const MARGIN = 8;

const cx = (...c: Array<string | false | undefined>) =>
  c.filter(Boolean).join(" ");

/** Theme and contrast; nothing when the app has no UiThemeProvider. */
function Appearance({ text }: { text: UiMessages["sidebar"] }) {
  const ui = useOptionalUiTheme();
  if (!ui) return null;
  const themes: { value: UiTheme; label: string }[] = [
    { value: "light", label: text.themeLight },
    { value: "dark", label: text.themeDark },
    { value: "system", label: text.themeSystem },
  ];
  return (
    <div className={styles.section}>
      <span className={styles.caption} aria-hidden="true">
        {text.theme}
      </span>
      <SegmentedControl
        aria-label={text.theme}
        size="sm"
        fullWidth
        options={themes}
        value={ui.theme}
        onChange={ui.setTheme}
      />
      <Switch
        size="sm"
        label={text.highContrast}
        checked={ui.resolvedContrast === "more"}
        onChange={(more) => ui.setContrast(more ? "more" : "normal")}
      />
    </div>
  );
}

/**
 * The "Mi cuenta" panel of SidebarUser. It opens in a portal beside the bar, or above the row when
 * there is no room beside it (a phone), and keeps the colours of the page whatever the bar's are.
 */
export default function AccountPanel({
  trigger,
  name,
  detail,
  picture,
  items = [],
  onOpenProfile,
  onSignOut,
  signOutIcon,
  text,
  children,
}: AccountPanelProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useEscapeKey(close, open);
  useFocusTrap(panel, open);

  const place = useCallback(() => {
    const el = panel.current;
    if (!button.current || !el) return;
    const row = button.current.getBoundingClientRect();
    const bar = (
      button.current.closest("aside") ?? button.current
    ).getBoundingClientRect();
    const { width, height } = el.getBoundingClientRect();
    const beside = bar.right + GAP + width + MARGIN <= window.innerWidth;
    const left = beside
      ? bar.right + GAP
      : Math.min(row.left, window.innerWidth - width - MARGIN);
    const bottom = beside ? row.bottom : row.top - GAP;
    const top = Math.min(bottom - height, window.innerHeight - height - MARGIN);
    el.style.left = `${Math.max(MARGIN, left)}px`;
    el.style.top = `${Math.max(MARGIN, top)}px`;
  }, []);

  // Before painting: it shows up already in its place. Every render, because its content may change.
  useLayoutEffect(() => {
    if (open) place();
  });

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (!button.current?.contains(target) && !panel.current?.contains(target))
        close();
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    window.addEventListener("resize", place);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("resize", place);
    };
  }, [open, close, place]);

  const choose = (action?: () => void) => () => {
    close();
    action?.();
  };

  return (
    <>
      {React.cloneElement(
        trigger as React.ReactElement<Record<string, unknown>>,
        {
          ref: button,
          "aria-haspopup": "dialog",
          "aria-expanded": open,
          "aria-controls": open ? id : undefined,
          onClick: () => setOpen(!open),
        },
      )}
      {open &&
        createPortal(
          <div
            ref={panel}
            id={id}
            role="dialog"
            aria-label={text.account}
            tabIndex={-1}
            className={styles.panel}
          >
            <div className={styles.person}>
              <span className={styles.picture} aria-hidden="true">
                {picture}
              </span>
              <span className={styles.name}>{name}</span>
              {detail && <span className={styles.detail}>{detail}</span>}
              {onOpenProfile && (
                <button
                  type="button"
                  className={styles.profile}
                  onClick={choose(onOpenProfile)}
                >
                  {text.profile}
                </button>
              )}
            </div>
            <Appearance text={text} />
            {children && <div className={styles.section}>{children}</div>}
            {(items.length > 0 || onSignOut) && (
              <div className={cx(styles.section, styles.options)}>
                {items.map((item, i) => {
                  const body = (
                    <>
                      {item.icon && (
                        <span className={styles.icon} aria-hidden="true">
                          {item.icon}
                        </span>
                      )}
                      {item.label}
                    </>
                  );
                  const look = cx(styles.option, item.danger && styles.danger);
                  return item.href && !item.disabled ? (
                    <a
                      key={i}
                      href={item.href}
                      className={look}
                      onClick={choose(item.onSelect)}
                    >
                      {body}
                    </a>
                  ) : (
                    <button
                      key={i}
                      type="button"
                      className={look}
                      disabled={item.disabled}
                      onClick={choose(item.onSelect)}
                    >
                      {body}
                    </button>
                  );
                })}
                {onSignOut && (
                  <button
                    type="button"
                    className={cx(styles.option, styles.danger)}
                    onClick={choose(onSignOut)}
                  >
                    <span className={styles.icon} aria-hidden="true">
                      {signOutIcon}
                    </span>
                    {text.signOut}
                  </button>
                )}
              </div>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}

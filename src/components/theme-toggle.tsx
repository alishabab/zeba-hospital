"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Icon, type IconName } from "./icons";

const options: { value: string; label: string; icon: IconName }[] = [
  { value: "light", label: "Light", icon: "sun" },
  { value: "dark", label: "Dark", icon: "moon" },
  { value: "system", label: "System", icon: "monitor" },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const control = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const menu = control.current?.querySelector<HTMLElement>('[role="menu"]');
    menu?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus();

    function dismiss(event: PointerEvent) {
      if (!control.current?.contains(event.target as Node)) setOpen(false);
    }
    function navigate(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        trigger.current?.focus();
      }
      if (event.key === "Tab") {
        setOpen(false);
        trigger.current?.focus();
      }
      const buttons = Array.from(menu?.querySelectorAll<HTMLButtonElement>("button") ?? []);
      const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
      let next: number | undefined;
      if (event.key === "ArrowDown") next = (current + 1) % buttons.length;
      if (event.key === "ArrowUp") next = (current - 1 + buttons.length) % buttons.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = buttons.length - 1;
      if (next !== undefined) {
        event.preventDefault();
        buttons[next]?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    control.current?.addEventListener("keydown", navigate);
    const element = control.current;
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      element?.removeEventListener("keydown", navigate);
    };
  }, [open]);

  return (
    <div className="theme-control" ref={control}>
      <button
        ref={trigger}
        type="button"
        className="theme-toggle"
        aria-label="Choose color theme"
        title="Choose color theme"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <Icon name="sun" size={19} className="theme-icon-sun" />
        <Icon name="moon" size={19} className="theme-icon-moon" />
      </button>
      {open && (
        <div className="theme-menu" id={menuId} role="menu" aria-label="Color theme">
          <span className="theme-menu-heading">Appearance</span>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="menuitemradio"
              tabIndex={-1}
              aria-checked={(theme ?? "system") === option.value}
              onClick={() => {
                setTheme(option.value);
                setOpen(false);
                trigger.current?.focus();
              }}
            >
              <Icon name={option.icon} size={17} />
              {option.label}
              {(theme ?? "system") === option.value && <Icon name="check" size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

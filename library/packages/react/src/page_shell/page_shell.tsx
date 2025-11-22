import * as React from "react";

export interface PageShellProps {
  children: any;
  theme?: "light" | "dark"; // Corresponds to .theme-light / .theme-dark
  className?: string;
}

function PageShell(props: PageShellProps) {
  function themeClass() {
    return props.theme === "dark" ? "theme-dark" : "theme-light";
  }

  return (
    <div className={`page-shell ${themeClass()} ${props.className || ""}`}>
      <div className="background-gradient" />
      <div className="page-container">{props.children}</div>
    </div>
  );
}

export default PageShell;

import React from "react"
import { tag } from "./style"

/**
 * Pill-shaped tag. Renders a <button> when `onClick` is given (filter chips),
 * otherwise a plain <span> (category labels on report cards).
 */
const Tag = ({ active, onClick, children }) => {
  if (onClick) {
    return (
      <button
        type="button"
        css={tag(active)}
        onClick={onClick}
        aria-pressed={active}
      >
        {children}
      </button>
    )
  }
  return <span css={tag(active)}>{children}</span>
}

export default Tag

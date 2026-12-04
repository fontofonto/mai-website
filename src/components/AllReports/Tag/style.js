import { css } from "@emotion/core"

export const tag = active => css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: "Barlow";
  font-weight: 500;
  font-size: 1.6rem;
  line-height: 1;
  white-space: nowrap;
  border-radius: 1000px;
  border: 1px solid;
  transition: all 0.2s;

  ${active
    ? `
      padding: 0.6rem 1rem;
      color: #3c2fff;
      border-color: #3c2fff;
      background-color: rgba(69, 57, 255, 0.1);
    `
    : `
      padding: 0.8rem 1.2rem;
      color: #26252d;
      border-color: rgba(38, 37, 45, 0.2);
      background-color: transparent;
    `}

  /* only filter chips (buttons) carry aria-pressed */
  &[aria-pressed]:hover {
    border-color: #3c2fff;
  }
`

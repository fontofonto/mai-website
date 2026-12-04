import { css } from "@emotion/core"

const darkBlue = "#0a0a80"

export const formCard = css`
  box-sizing: border-box;
  width: 100%;
  padding: 2.4rem;
  background: #fff;
  border: 2px solid ${darkBlue};
  border-radius: 8px;
  filter: drop-shadow(0 4px 2px rgba(0, 0, 0, 0.25));
  font-family: "Barlow";

  * {
    box-sizing: border-box;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 2.4rem;
  }
`

export const header = css`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin-bottom: 2.4rem;
  line-height: 1.4;

  h2 {
    margin: 0;
    font-weight: 700;
    font-size: 1.8rem;
    line-height: 1.4;
    color: ${darkBlue};
  }

  p {
    margin: 0;
    font-weight: 500;
    font-size: 1.4rem;
    color: rgba(21, 21, 21, 0.8);
  }
`

export const fields = css`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`

export const field = css`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  label {
    font-weight: 700;
    font-size: 1.4rem;
    line-height: 1;
    color: ${darkBlue};
  }

  input {
    width: 100%;
    padding: 0.8rem 1.2rem;
    border: 1px solid transparent;
    border-radius: 2px;
    background-color: rgba(32, 0, 80, 0.05);
    font-family: "Barlow";
    font-weight: 500;
    font-size: 1.4rem;
    line-height: 1;
    color: rgba(10, 10, 128, 0.8);
    transition: border-color 0.2s;

    &:hover,
    &:focus {
      outline: none;
      border-color: ${darkBlue};
    }
  }
`

export const checkboxLabel = css`
  position: relative;
  display: flex;
  gap: 0.8rem;
  align-items: flex-start;
  cursor: pointer;
  font-weight: 500;
  font-size: 1.4rem;
  line-height: 24px;
  color: ${darkBlue};

  /* native checkbox stays focusable/accessible but is visually replaced */
  input {
    position: absolute;
    opacity: 0;
    width: 24px;
    height: 24px;
    margin: 0;
  }

  input:focus-visible + span {
    outline: 2px solid ${darkBlue};
    outline-offset: 2px;
  }
`

export const checkboxBox = css`
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border: 2px solid #00d2c8;
  border-radius: 2px;
  background: #fff;

  img {
    display: block;
    /* the checked-state asset includes its own border; overlay the box */
    margin: -2px;
    width: 24px;
    height: 24px;
  }
`

export const selectedSection = css`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  ul {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
`

export const sectionLabel = css`
  margin: 0;
  font-weight: 700;
  font-size: 1.4rem;
  line-height: 1;
  color: ${darkBlue};
`

export const selectedItem = css`
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  margin: 0;
  font-weight: 500;
  font-size: 1.6rem;
  line-height: 1.4;
  color: #151515;
`

export const removeButton = css`
  flex-shrink: 0;
  /* center the 20px icon on the first 22.4px text line */
  margin-top: 0.12rem;
  padding: 0;
  line-height: 0;

  img {
    width: 20px;
    height: 20px;
  }

  &:hover {
    opacity: 0.7;
  }
`

export const emptySelection = css`
  margin: 0;
  font-weight: 500;
  font-size: 1.4rem;
  line-height: 1.4;
  color: rgba(21, 21, 21, 0.4);
`

export const submitSection = css`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`

export const submitButton = css`
  width: 100%;
  height: 4.4rem;
  padding: 1.2rem;
  white-space: nowrap;
  border-radius: 4px;
  background-color: ${darkBlue};
  font-family: "Barlow";
  font-weight: 700;
  font-size: 1.8rem;
  line-height: 2rem;
  color: #fff;
  transition: opacity 0.2s;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    opacity: 0.9;
  }
`

export const disclaimer = css`
  margin: 0;
  font-family: Roboto, sans-serif;
  font-weight: 400;
  font-size: 1.2rem;
  line-height: 1.5;
  letter-spacing: -0.006px;
  color: rgba(21, 21, 21, 0.4);
`

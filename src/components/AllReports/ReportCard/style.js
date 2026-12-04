import { css } from "@emotion/core"

export const card = css`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
  padding: 0 1.6rem 1.6rem;
  background: #fff;
  border: 2px solid #0a0a80;
  border-radius: 8px;
  box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  box-sizing: border-box;
`

export const thumbnail = css`
  /* bleed past the card's horizontal padding */
  margin: 0 -1.6rem;
  height: 16.1rem;
  border-bottom: 1px solid #d1d1f0;
  background: linear-gradient(to bottom, #f4f2f6, #e6deee);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const intro = css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.6rem;
`

export const title = css`
  margin: 0;
  font-family: "Barlow";
  font-weight: 700;
  font-size: 1.8rem;
  line-height: 1.4;
  color: #151515;
`

export const tagList = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`

export const actionRow = css`
  display: flex;
  justify-content: flex-end;
`

export const actionButton = selected => css`
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 1.2rem;
  border-radius: 4px;
  border: 1px solid ${selected ? "#6bf390" : "rgba(38, 37, 45, 0.4)"};
  background-color: ${selected ? "#6bf390" : "#fff"};
  font-family: "Barlow";
  font-weight: 700;
  font-size: 1.6rem;
  line-height: 1;
  color: ${selected ? "#151515" : "#000"};
  white-space: nowrap;
  transition: all 0.2s;

  img {
    display: block;
    width: 24px;
    height: 24px;
  }

  &:hover {
    border-color: ${selected ? "#39d965" : "#0a0a80"};
  }
`

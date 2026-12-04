import { css } from "@emotion/core"
import { mq } from "@/theme"

export const filterBar = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.8rem;
  margin-bottom: 2.4rem;
`

export const filterLabel = css`
  font-family: "Barlow";
  font-weight: 700;
  font-size: 1.6rem;
  line-height: 1;
  color: rgba(21, 21, 21, 0.4);
`

export const grid = css`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2.4rem 2.3rem;

  ${mq.mobile} {
    grid-template-columns: 1fr;
  }
`

export const emptyText = css`
  font-family: "Barlow";
  font-size: 1.6rem;
  color: rgba(21, 21, 21, 0.6);
`

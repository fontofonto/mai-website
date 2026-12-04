import { css } from "@emotion/core"
import { mq } from "@/theme"

export const introSection = css`
  font-family: "Barlow";
  margin-bottom: 4rem;

  h1 {
    margin: 4.3rem 0 3.6rem;
    font-weight: 700;
    font-size: 5.2rem;
    line-height: 1.25;
    color: #0a0a80;

    span {
      color: #39d965;
    }
  }

  p {
    margin: 0;
    font-weight: 500;
    font-size: 1.8rem;
    line-height: 1.4;
    color: rgba(21, 21, 21, 0.8);
  }

  ${mq.mobile} {
    h1 {
      margin-top: 0;
      font-size: 4rem;
    }
  }
`

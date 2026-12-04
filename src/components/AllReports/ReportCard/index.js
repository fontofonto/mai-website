import React from "react"
import Tag from "@/components/AllReports/Tag"
import addToCartIcon from "@/images/all-reports/icon-add-to-cart.svg"
import checkIcon from "@/images/all-reports/icon-check.svg"
import {
  card,
  thumbnail,
  intro,
  title,
  tagList,
  actionRow,
  actionButton,
} from "./style"

const ReportCard = ({ report, selected, onToggle }) => (
  <article css={card}>
    <div css={thumbnail}>
      <img src={report.thumbnail} alt={report.title} loading="lazy" />
    </div>
    <div css={intro}>
      <h3 css={title}>{report.title}</h3>
      <div css={tagList}>
        {report.categories.map(category => (
          <Tag key={category} active>
            {category}
          </Tag>
        ))}
      </div>
    </div>
    <div css={actionRow}>
      <button
        type="button"
        css={actionButton(selected)}
        onClick={() => onToggle(report.id)}
        aria-pressed={selected}
        aria-label={
          selected
            ? `Remove ${report.title} from selected reports`
            : `Add ${report.title} to selected reports`
        }
      >
        <img
          src={selected ? checkIcon : addToCartIcon}
          alt=""
          width="24"
          height="24"
        />
        <span>{selected ? "Added" : "Add to Cart"}</span>
      </button>
    </div>
  </article>
)

export default ReportCard

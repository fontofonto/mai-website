import React, { useState, useMemo } from "react"
import Tag from "@/components/AllReports/Tag"
import ReportCard from "@/components/AllReports/ReportCard"
import { CATEGORIES } from "@/components/AllReports/reports"
import { filterBar, filterLabel, grid, emptyText } from "./style"

const ALL = "All"

const ReportList = ({ reports, selectedIds, onToggle }) => {
  const [filter, setFilter] = useState(ALL)

  const visibleReports = useMemo(
    () =>
      filter === ALL
        ? reports
        : reports.filter(report => report.categories.includes(filter)),
    [reports, filter]
  )

  return (
    <section>
      <div css={filterBar}>
        <span css={filterLabel}>Filter:</span>
        {[ALL, ...CATEGORIES].map(category => (
          <Tag
            key={category}
            active={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </Tag>
        ))}
      </div>
      {visibleReports.length > 0 ? (
        <div css={grid}>
          {visibleReports.map(report => (
            <ReportCard
              key={report.id}
              report={report}
              selected={selectedIds.includes(report.id)}
              onToggle={onToggle}
            />
          ))}
        </div>
      ) : (
        <p css={emptyText}>No reports in this category yet.</p>
      )}
    </section>
  )
}

export default ReportList

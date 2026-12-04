import React, { useState, useMemo, useCallback } from "react"
import Layout from "@/components/layout"
import SEO from "@/components/seo"
import { css } from "@emotion/core"
import { mq } from "@/theme"
import SlopedSection from "@/components/SlopedBackground"
import IntroSection from "@/components/AllReports/IntroSection"
import ReportList from "@/components/AllReports/ReportList"
import AnnualReportForm from "@/components/AllReports/Form"
import reports from "@/components/AllReports/reports"

import "@/fonts/barlow.css"

import ogImageJpg from "@/images/annual-report/digital-economy-annual-report-2024/og-image.jpg"

const layout = css`
  box-sizing: border-box;
  max-width: 100rem;
  margin: 0 auto;
  padding: 12rem 0 10rem;
  display: grid;
  grid-template-columns: minmax(0, 65.3rem) 30.5rem;
  justify-content: space-between;
  align-items: start;
  gap: 4.2rem;
  /* SlopedSection centers text by default */
  text-align: left;

  ${mq.tablet} {
    grid-template-columns: minmax(0, 1fr);
    padding: 12rem 2.4rem 8rem;
    gap: 4rem;
  }
`

const aside = css`
  /* stays in view while scrolling the report list (header is 12rem tall) */
  position: sticky;
  top: 12rem;
  max-height: calc(100vh - 13.6rem);
  overflow-y: auto;

  ${mq.tablet} {
    position: static;
    max-height: none;
    max-width: 50rem;
  }
`

const background = theme => css`
  padding: 0;
  background-image: ${theme.linearGradients.greenDarkToLight};
`

const createGreenWhiteLinearGradient = (deg, percentage) =>
  `linear-gradient(${deg},#B3FFCB,#FFFFFF ${percentage})`

const AllReportsPage = () => {
  const [selectedIds, setSelectedIds] = useState([])

  const toggleReport = useCallback(
    id =>
      setSelectedIds(prev =>
        prev.includes(id)
          ? prev.filter(selectedId => selectedId !== id)
          : [...prev, id]
      ),
    []
  )

  const removeReport = useCallback(
    id => setSelectedIds(prev => prev.filter(selectedId => selectedId !== id)),
    []
  )

  // keep the order the user added them in
  const selectedReports = useMemo(
    () =>
      selectedIds
        .map(id => reports.find(report => report.id === id))
        .filter(Boolean),
    [selectedIds]
  )

  return (
    <Layout headerMode="light">
      <SEO
        title="Get Free Reports"
        description="Check out Measurable AI’s reports capturing key insights covering food delivery, ride-hailing and e-commerce."
        meta={[
          {
            property: `og:image`,
            content: `https://www.measurable.ai${ogImageJpg}`,
          },
        ]}
      />
      <SlopedSection
        css={background}
        slopedBackgroundImage={createGreenWhiteLinearGradient(
          "-111.5deg",
          "50%"
        )}
      >
        <div css={layout}>
          <div>
            <IntroSection />
            <ReportList
              reports={reports}
              selectedIds={selectedIds}
              onToggle={toggleReport}
            />
          </div>
          <aside css={aside}>
            <AnnualReportForm
              selectedReports={selectedReports}
              onRemoveReport={removeReport}
            />
          </aside>
        </div>
      </SlopedSection>
    </Layout>
  )
}

export default AllReportsPage

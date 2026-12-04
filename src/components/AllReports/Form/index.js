import React, { useState } from "react"
import checkboxCheckedIcon from "@/images/all-reports/icon-checkbox-checked.svg"
import removeIcon from "@/images/all-reports/icon-remove.svg"
import {
  formCard,
  header,
  fields,
  field,
  checkboxLabel,
  checkboxBox,
  selectedSection,
  sectionLabel,
  selectedItem,
  removeButton,
  emptySelection,
  submitSection,
  submitButton,
  disclaimer,
} from "./style"

const FIELDS = [
  { name: "customer_name", label: "Name", type: "text", autoComplete: "name" },
  {
    name: "email_address",
    label: "Work Email",
    type: "email",
    autoComplete: "email",
  },
  {
    name: "title",
    label: "Job Title",
    type: "text",
    autoComplete: "organization-title",
  },
  {
    name: "company_name",
    label: "Company Name",
    type: "text",
    autoComplete: "organization",
  },
  { name: "linkedin", label: "LinkedIn", type: "url", autoComplete: "url" },
]

const initialValues = FIELDS.reduce(
  (values, { name }) => ({ ...values, [name]: "" }),
  { request_demo: true }
)

const AnnualReportForm = ({ selectedReports, onRemoveReport }) => {
  const [values, setValues] = useState(initialValues)

  const setValue = (name, value) =>
    setValues(prev => ({ ...prev, [name]: value }))

  const disabled =
    selectedReports.length === 0 ||
    FIELDS.some(({ name }) => !values[name].trim())

  const handleSubmit = event => {
    event.preventDefault()
    // TODO: send `payload` to the report request API once it's available.
    // eslint-disable-next-line no-unused-vars
    const payload = {
      ...values,
      report_ids: selectedReports.map(report => report.id),
    }
  }

  return (
    <section css={formCard} id="signup-form">
      <div css={header}>
        <h2>Sign Up to Download</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur. Vestibulum pellentesque nulla
          interdum nulla vivamus quis.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div css={fields}>
          {FIELDS.map(({ name, label, type, autoComplete }) => (
            <div css={field} key={name}>
              <label htmlFor={`all-reports-${name}`}>{label}*</label>
              <input
                id={`all-reports-${name}`}
                name={name}
                type={type}
                autoComplete={autoComplete}
                required
                value={values[name]}
                onChange={event => setValue(name, event.target.value)}
              />
            </div>
          ))}

          <label htmlFor="all-reports-demo" css={checkboxLabel}>
            <input
              type="checkbox"
              id="all-reports-demo"
              name="request_demo"
              checked={values.request_demo}
              onChange={event => setValue("request_demo", event.target.checked)}
            />
            <span css={checkboxBox} aria-hidden="true">
              {values.request_demo && (
                <img src={checkboxCheckedIcon} alt="" width="24" height="24" />
              )}
            </span>
            <span>I would like a demo of Measurable AI.</span>
          </label>
        </div>

        <div css={selectedSection}>
          <p css={sectionLabel}>Selected Reports</p>
          {selectedReports.length === 0 ? (
            <p css={emptySelection}>
              No reports selected yet. Add reports from the list.
            </p>
          ) : (
            <ul>
              {selectedReports.map(report => (
                <li css={selectedItem} key={report.id}>
                  <button
                    type="button"
                    css={removeButton}
                    onClick={() => onRemoveReport(report.id)}
                    aria-label={`Remove ${report.title}`}
                  >
                    <img src={removeIcon} alt="" width="20" height="20" />
                  </button>
                  <span>{report.title}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div css={submitSection}>
          <button type="submit" css={submitButton} disabled={disabled}>
            Download Selected Reports
          </button>
          <p css={disclaimer}>
            By submitting your information, you agree to the privacy policy and
            to learn more about offers and promotions from Measurable AI.
          </p>
        </div>
      </form>
    </section>
  )
}

export default AnnualReportForm

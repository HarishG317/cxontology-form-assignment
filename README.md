# CXOntology Form Assignment

This project is a React + TypeScript implementation inspired by the CXOntology homepage. It includes reusable homepage sections and a working contact form with validation and success-message behavior.

## Sections Implemented

- Header navigation
- Hero/banner section
- Grid content section
- Contact form section
- Footer section

## Contact Form Features

- Controlled form inputs
- TypeScript form data model
- Required field validation
- Business email validation
- Submit loading state
- Success message after valid submission
- Error message for invalid submissions
- Form reset after successful submission
- Responsive layout

## Test Cases

| Test Case | Action | Expected Result | Status |
|---|---|---|---|
| Empty form submission | Click submit with no inputs | Required field error appears | Passed |
| Invalid email | Submit form with invalid email | Email validation error appears | Passed |
| Valid form submission | Fill required fields and submit | Success message appears | Passed |
| Multiple submit clicks | Submit while loading | Button is disabled during submission | Passed |
| Responsive layout | Resize browser | Layout remains readable | Passed |

## How to Run

```bash
npm install
npm run dev
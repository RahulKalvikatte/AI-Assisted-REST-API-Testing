# GenAI-Assisted Testing – Prompt Engineering Documentation

## Overview

This document contains the Generative AI prompts used during the Restful Booker REST API automation project.

The objective is to demonstrate the practical application of Generative AI and prompt engineering in software testing activities, including test case generation, test planning, test strategy preparation, and defect reporting.

## Project Details

| Parameter | Details |
|---|---|
| Project | AI-Assisted REST API Testing |
| Application | Restful Booker |
| API Testing Tools | Postman and Newman |
| Automation Language | JavaScript |
| CI/CD | GitHub Actions |
| AI Tool | ChatGPT |
| Reporting | Newman HTML Extra Reporter |

## Prompt 1 – AI-Assisted Test Case Generation

### Objective

Generate structured API test cases covering functional, positive, negative, and boundary value testing scenarios.

### Prompt

Act as a Senior QA Automation Engineer. Generate 20 practical API test cases for the Restful Booker REST API (https://restful-booker.herokuapp.com/apidoc/index.html).

Cover authentication, CRUD operations, positive and negative scenarios, unauthorized access, boundary value analysis, JSON schema validation, response time validation, and data integrity.

Present the test cases in a table with Test Case ID, Test Scenario, HTTP Method, Endpoint, Test Data, Expected Result, Priority, and Test Type.

Use the documented API behavior. Clearly identify any assumed business requirements and exploratory scenarios. Do not invent API requirements or claim that tests have been executed. Make the test cases suitable for Postman and Newman automation.

### Output

Generated test case documentation is maintained in [test-cases.md](./test-cases.md).

---

## Prompt 2 – AI-Assisted Test Planning

### Objective

Generate a structured test plan defining testing objectives, scope, environment, execution approach, and completion criteria.

### Prompt

Act as a Senior QA Engineer and prepare a professional test plan for the Restful Booker REST API automation project.

Project details:

- API: Restful Booker
- Testing tools: Postman and Newman
- CI/CD: GitHub Actions
- Automated collection: 17 requests
- Test execution: 79 passing assertion executions across CRUD and boundary test runs
- Testing coverage: Authentication, CRUD operations, negative testing, boundary value analysis, JSON schema validation, data integrity and response time validation.

Include the following sections:

1. Test objectives
2. Testing scope (in-scope and out-of-scope)
3. Test environment
4. Testing types
5. Testing tools
6. Entry and exit criteria
7. Test deliverables
8. Risks and mitigation
9. Test execution approach

Keep the test plan concise, practical and suitable for a professional GitHub portfolio project. Distinguish verified results from proposed testing criteria. Do not invent requirements or execution results.

Provide the output in Markdown format.

### Output

Generated test plan documentation is maintained in [test-plan.md](./test-plan.md).

---

## Prompt 3 – AI-Assisted Test Strategy

### Objective

Generate a professional testing strategy covering automation, risk-based testing, regression testing, CI/CD integration, and quality metrics.

### Prompt

Act as a Senior QA Automation Engineer and prepare a professional test strategy for the Restful Booker REST API automation project.

Project details:

- API testing: Postman and REST APIs
- Automation: JavaScript assertions and Newman
- CI/CD: GitHub Actions
- Data-driven testing: CSV files
- Reporting: Newman HTML Extra Reporter
- Automated collection: 17 requests
- Execution results: 79 passing assertion executions with zero failures

Include the following sections:

1. Test strategy overview
2. Testing approach
3. Risk-based testing and prioritization
4. Automation strategy
5. Test data management
6. Regression testing strategy
7. CI/CD integration strategy
8. Defect management
9. Test reporting and quality metrics
10. AI-assisted testing approach
11. Limitations and future improvements

Keep the strategy concise, practical, and suitable for a QA Automation Engineer's GitHub portfolio.

Distinguish implemented features from proposed improvements. Do not invent requirements, tools, or execution results.

Provide the output in Markdown format.

### Output

Generated test strategy documentation is maintained in [test-strategy.md](./test-strategy.md).

---

## Prompt 4 – AI-Assisted Bug Reporting

### Objective

Generate a structured defect report based on actual API testing observations while distinguishing confirmed behavior from assumed business requirements.

### Prompt

Act as a Senior QA Engineer and prepare a professional defect report based on the following API testing observation.

**Application:** Restful Booker REST API

**Endpoint:** POST /booking

**Testing tools:** Postman and Newman

**Observation:** The API accepts a negative booking price (totalprice = -1), returns HTTP 200 OK, generates a valid booking ID, and returns the submitted negative price in the response.

**Expected behavior:** Assuming booking prices must be positive, the API should reject negative prices with an appropriate client error response.

Include the following sections:

1. Defect ID
2. Defect title
3. Defect description
4. Test environment
5. Preconditions
6. Steps to reproduce
7. Sample request body
8. Expected result
9. Actual result
10. Suggested severity and priority
11. Defect status
12. Potential business impact
13. Recommended resolution
14. Retesting approach

Classify this observation as a potential input validation gap requiring requirement confirmation, rather than a confirmed defect.

Do not invent execution evidence or documented business requirements. Clearly distinguish observed behavior from assumptions.

Provide the output in professional Markdown format.

### Output

Generated defect documentation is maintained in [bug-report.md](./bug-report.md).

---

## Prompt Engineering Techniques

The following prompt engineering techniques were applied throughout the project.

| Technique | Application |
|---|---|
| Role-Based Prompting | Assigning the AI a Senior QA Engineer or QA Automation Engineer role. |
| Contextual Prompting | Providing project details, tools, API information, and execution results. |
| Structured Output Prompting | Specifying required sections, tables, and Markdown formatting. |
| Constraint-Based Prompting | Restricting unsupported assumptions and fabricated results. |
| Task-Specific Prompting | Creating separate prompts for individual testing activities. |
| Evidence-Based Prompting | Providing actual Newman execution observations for defect reporting. |

## Human Validation Guidelines

AI-generated testing deliverables must be reviewed before adoption.

- Verify generated test cases against API behavior and available documentation.
- Validate expected HTTP status codes and response structures.
- Compare generated documentation with existing automation scripts.
- Distinguish executed test scenarios from proposed scenarios.
- Avoid treating assumed business requirements as confirmed requirements.
- Verify execution statistics against actual Newman reports.
- Review defect severity and priority before final classification.
- Remove inaccurate or unsupported AI-generated information.

## Benefits of GenAI-Assisted Testing

Potential benefits demonstrated through this workflow include:

- Faster test documentation preparation.
- Improved identification of potential test scenarios.
- Structured test planning and strategy preparation.
- Consistent defect report formatting.
- Reduced repetitive documentation effort.
- Improved test coverage exploration.
- Reusable prompts for future testing projects.

No quantitative productivity improvement has been measured as part of this project.

## Limitations

- AI-generated outputs may contain inaccuracies.
- Generated test scenarios require manual verification.
- Generative AI cannot independently confirm undocumented business requirements.
- AI-generated documentation does not replace actual test execution.
- Human oversight remains necessary for defect classification and quality decisions.

## Conclusion

This project demonstrates the practical application of Generative AI and prompt engineering in REST API testing.

ChatGPT supports test case generation, test planning, test strategy preparation, and defect report drafting, while Postman, Newman, and GitHub Actions provide actual automated test execution.

The approach combines AI-assisted documentation with evidence-based testing and human oversight to support reliable and maintainable quality assurance workflows.
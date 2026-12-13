# Test Strategy – Restful Booker REST API Automation

## 1. Test Strategy Overview

This test strategy defines the testing approach, automation practices, risk management, and continuous integration processes for the Restful Booker REST API automation project.

The primary objective is to ensure functional correctness, data integrity, reliable API interactions, and repeatable automated test execution using Postman, Newman, and GitHub Actions.

The strategy combines manual API testing, automated regression testing, data-driven testing, and AI-assisted test documentation.

## 2. Testing Approach

The project follows a combination of manual and automated testing approaches.

| Testing Approach | Purpose |
|---|---|
| Manual API Testing | Understand API functionality and validate endpoint behavior. |
| Functional Testing | Verify authentication and booking CRUD operations. |
| Positive Testing | Validate successful operations using valid inputs. |
| Negative Testing | Verify invalid credentials, invalid booking IDs, and unauthorized operations. |
| Boundary Value Testing | Evaluate API behavior for different booking price values. |
| Schema Validation | Verify JSON response structure and data types. |
| Data Integrity Testing | Ensure consistency between submitted and retrieved data. |
| Response Time Validation | Validate responses against the project-defined 3000 ms threshold. |
| Regression Testing | Identify unexpected changes through repeated automated execution. |

## 3. Risk-Based Testing and Prioritization

Test scenarios are prioritized based on functional importance, potential impact, and API dependencies.

| Functional Area | Risk | Priority |
|---|---|---|
| Authentication | Authentication failure prevents authorized operations. | High |
| Booking Creation | Incorrect creation affects subsequent API operations. | High |
| Booking Retrieval | Incorrect responses affect data reliability. | High |
| Booking Update | Incorrect updates may cause data inconsistency. | High |
| Booking Deletion | Failed deletion may leave unwanted records. | High |
| Unauthorized Access | Unauthorized modifications may compromise data integrity. | High |
| JSON Schema Validation | Unexpected response changes may affect API consumers. | Medium |
| Boundary Value Validation | Unexpected input acceptance may indicate validation gaps. | Medium |
| Response Time | Slow responses may affect application usability. | Medium |

These priorities represent project-defined testing priorities rather than official business requirements.

## 4. Automation Strategy

The automation framework uses Postman collections and JavaScript assertions, with Newman supporting command-line execution.

### Implemented Automation Features

- Reusable Postman collection containing 17 automated requests.
- Environment-based configuration.
- Dynamic authentication token generation.
- API chaining using environment variables.
- Dynamic test data generation.
- HTTP status code and response body validation.
- JSON schema validation.
- Positive and negative test scenarios.
- CSV-based data-driven testing.
- Automated test data cleanup on successful execution.
- Newman HTML report generation.

### Collection Organization

The automated collection is divided into two independent test suites:

- **CRUD and Negative Tests:** 14 requests covering authentication, CRUD operations, unauthorized access, and data integrity.
- **Boundary Value Tests:** 3 requests covering authentication, boundary price validation, and booking cleanup.

Dependent requests are maintained in sequential execution order to ensure required authentication tokens, booking IDs, and test data are available.

## 5. Test Data Management

Test data is managed through Postman environment variables, JavaScript pre-request scripts, and external CSV files.

### Implemented Practices

- Generate unique booking data dynamically.
- Store authentication tokens and booking IDs during execution.
- Reuse response data in dependent API requests.
- Maintain expected booking data for response validation.
- Execute boundary tests using external CSV data.
- Delete created test bookings during successful execution.
- Clear temporary environment variables after execution.

### Boundary Test Data

| Test Value | Testing Purpose |
|---:|---|
| -1 | Explore negative price acceptance. |
| 0 | Explore zero-price acceptance. |
| 1 | Evaluate a small positive price. |
| 2 | Evaluate another small positive price. |
| 999999 | Explore large price acceptance. |

These values are exploratory inputs. Official minimum and maximum price requirements have not been established.

## 6. Regression Testing Strategy

Automated regression testing validates existing API functionality through repeated execution of the Postman test suites.

### Execution Commands

Execute CRUD and negative tests:

```bash
npm run test:crud
```

Execute data-driven boundary tests:

```bash
npm run test:boundary
```

Execute both test suites:

```bash
npm test
```

Regression testing is performed locally and through GitHub Actions to identify unexpected API behavior and assertion failures.

## 7. CI/CD Integration Strategy

GitHub Actions is used to automate REST API test execution.

### Workflow Triggers

- Push to the main branch.
- Pull request targeting the main branch.
- Manual workflow execution.

### Pipeline Execution Flow

```text
GitHub Push / Pull Request
          |
          v
Checkout Repository
          |
          v
Setup Node.js Environment
          |
          v
Install Dependencies
          |
          v
Execute Newman Test Suites
          |
          v
Generate HTML Reports
          |
          v
Validate Pipeline Result
```

The pipeline uses `npm ci` for dependency installation and `npm test` for automated test execution.

Assertion failures cause the test command and corresponding workflow step to fail.

The GitHub Actions workflow has been successfully executed, as confirmed during project implementation.

## 8. Defect Management

Unexpected API behavior and automation failures are investigated before being classified as defects.

### Defect Management Process

1. Identify unexpected behavior during test execution.
2. Reproduce the issue using Postman or Newman.
3. Compare actual results with documented or agreed expected behavior.
4. Capture request details, responses, and execution evidence.
5. Document the issue with severity, priority, and reproduction steps.
6. Retest the issue when a resolution becomes available.

### Identified Observation

During boundary testing, the API accepted a negative booking price and returned a successful response.

This behavior is classified as a potential input validation gap rather than a confirmed defect because an official minimum-price requirement has not been established.

## 9. Test Reporting and Quality Metrics

Newman HTML Extra Reporter is used to generate execution reports containing assertion results, request details, response times, and failure information.

### Recorded Successful Execution Results

| Metric | CRUD and Negative Tests | Boundary Value Tests | Total |
|---|---:|---:|---:|
| Iterations | 1 | 5 | 6 |
| Request Executions | 14 | 15 | 29 |
| Assertion Executions | 49 | 30 | 79 |
| Passed Assertions | 49 | 30 | 79 |
| Failed Assertions | 0 | 0 | 0 |
| Pass Rate | 100% | 100% | 100% |

**Unique Automated Requests:** 17

**GitHub Actions Status:** Passed, as reported during project implementation.

### Quality Metrics

- Assertion pass rate.
- Failed assertion count.
- Request execution count.
- Average API response time.
- Total test execution duration.
- CI workflow execution status.

Generated HTML reports are excluded from version control to reduce the risk of exposing authentication tokens and sensitive request details.

## 10. AI-Assisted Testing Approach

Generative AI and prompt engineering are used to support software testing activities and improve documentation efficiency.

### AI-Assisted Activities

- Test case generation.
- Positive and negative scenario identification.
- Boundary value scenario suggestions.
- Test plan preparation.
- Test strategy preparation.
- Defect report drafting.
- Test coverage improvement suggestions.

### Human Validation

AI-generated outputs must be reviewed against actual API behavior, documented requirements, and existing automation scripts.

AI-generated assumptions are not treated as confirmed requirements, and proposed test scenarios are not reported as executed tests.

Generative AI acts as a testing assistant rather than a replacement for manual verification or automated test execution.

## 11. Limitations and Future Improvements

### Current Limitations

- Dependency on a publicly hosted API.
- Shared test environment with limited control over availability and data.
- Limited documented business validation requirements.
- Response time assertions do not represent comprehensive performance testing.
- No comprehensive security or penetration testing.
- Test cleanup may be interrupted by unexpected execution failures.
- AI-generated documentation requires human validation.

### Proposed Future Improvements

- Expand API test coverage with additional input validation scenarios.
- Introduce more robust test data cleanup mechanisms.
- Implement sanitized CI report artifact publishing.
- Explore Model Context Protocol (MCP) and AI agent-assisted testing workflows.
- Introduce dedicated API performance testing.
- Expand regression coverage based on identified risks.

These improvements are proposed enhancements and are not represented as implemented features.

## Conclusion

The Restful Booker REST API automation project demonstrates a structured and maintainable API testing strategy using Postman, JavaScript, Newman, GitHub Actions, and Generative AI.

The recorded successful execution achieved 79 passing assertion executions with zero failures across CRUD, negative, and boundary test suites.

The strategy supports repeatable automated testing, continuous integration, data-driven validation, and AI-assisted quality assurance while maintaining human oversight and accurate test reporting.

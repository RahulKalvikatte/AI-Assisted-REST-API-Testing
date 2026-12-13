# Test Plan – Restful Booker REST API Automation

## 1. Test Objectives

The objective of this project is to validate the functionality, reliability, and data integrity of the Restful Booker REST API through manual and automated testing.

- Validate authentication and booking CRUD operations.
- Verify HTTP status codes, response bodies, and JSON schemas.
- Validate unauthorized access and invalid input scenarios.
- Evaluate boundary values and identify potential validation gaps.
- Enable repeatable test execution using Newman.
- Integrate automated API testing with GitHub Actions.

## 2. Testing Scope

### In Scope

- Authentication and token generation.
- Create, Read, Update, Partial Update, and Delete booking operations.
- Positive and negative API testing.
- Unauthorized update and deletion attempts.
- Boundary value analysis.
- JSON schema and data type validation.
- Response time validation.
- API chaining and dynamic test data management.
- Automated regression testing through CI/CD.

### Out of Scope

- UI and usability testing.
- Load, stress, and scalability testing.
- Comprehensive security and penetration testing.
- Database-level validation.
- Production infrastructure testing.

## 3. Test Environment

| Component | Details |
|---|---|
| Application | Restful Booker |
| Base URL | https://restful-booker.herokuapp.com |
| API Architecture | REST |
| Data Format | JSON |
| Authentication | Token-based authentication |
| Local Environment | Windows |
| CI Environment | GitHub Actions – Ubuntu |
| Test Environment | Public demo API |
| Runtime | Node.js |

## 4. Testing Types

| Testing Type | Description |
|---|---|
| Functional Testing | Validate authentication and CRUD operations. |
| Positive Testing | Verify successful operations using valid inputs. |
| Negative Testing | Validate invalid credentials, invalid IDs, and unauthorized requests. |
| Boundary Value Testing | Evaluate booking price boundary values. |
| Schema Validation | Verify JSON response structure and data types. |
| Data Integrity Testing | Verify consistency between submitted and retrieved booking data. |
| Response Time Validation | Validate responses against the configured 3000 ms threshold. |
| Regression Testing | Re-execute automated test suites to identify unexpected changes. |
| Data-Driven Testing | Execute boundary scenarios using external CSV test data. |

## 5. Testing Tools

| Tool | Purpose |
|---|---|
| Postman | API testing, scripting, and collection management |
| Newman | Command-line automated test execution |
| JavaScript | Assertions and dynamic test data generation |
| Newman HTML Extra Reporter | HTML test report generation |
| Git and GitHub | Version control and repository management |
| GitHub Actions | Automated CI test execution |
| Visual Studio Code | Project development and maintenance |
| ChatGPT | AI-assisted test documentation and scenario generation |

## 6. Entry and Exit Criteria

### Entry Criteria

- Restful Booker API is accessible.
- Postman collection and environment are configured.
- Required testing tools and dependencies are installed.
- Test scenarios and test data are prepared.
- Authentication and API dependencies are available.

### Exit Criteria

- All planned automated test scenarios are executed.
- All expected assertions pass successfully.
- Test execution reports are generated.
- Created test bookings are cleaned up during successful execution.
- Identified issues and potential validation gaps are documented.
- GitHub Actions workflow completes successfully.

These criteria define the expected conditions for successful test completion.

## 7. Test Deliverables

- Automated Postman collection.
- Postman QA environment configuration.
- Boundary value test data CSV.
- AI-assisted test case documentation.
- Test plan and test strategy.
- Defect and observation reports.
- Newman HTML execution reports.
- GitHub Actions workflow.
- Test execution evidence.
- Project README documentation.

Documentation deliverables are maintained as the project progresses.

## 8. Risks and Mitigation

| Risk | Mitigation |
|---|---|
| Public API unavailability | Verify API accessibility before execution. |
| Shared test environment | Generate unique test data and clean up created bookings. |
| Authentication token expiration | Generate fresh tokens during execution. |
| Incorrect request execution order | Maintain sequential execution for dependent API requests. |
| Network latency | Apply response time assertions and investigate intermittent failures. |
| Test data dependency | Use dynamic environment variables and external CSV data. |
| Undocumented business requirements | Classify unexpected behavior as exploratory observations until requirements are confirmed. |
| Sensitive information exposure | Exclude unsanitized reports and private credentials from version control. |
| Inaccurate AI-generated documentation | Review and validate AI-generated content against actual API behavior. |

## 9. Test Execution Approach

### 9.1 Manual Testing

Execute API requests using Postman to understand endpoint behavior, authentication requirements, response structures, and expected status codes.

### 9.2 Automated Testing

Implement reusable JavaScript assertions, API chaining, dynamic test data generation, JSON schema validation, and environment variable management.

### 9.3 Data-Driven Testing

Execute boundary value scenarios using external CSV data to evaluate API behavior across multiple booking price inputs.

### 9.4 Command-Line Execution

Execute the automated test suites using Newman.

```bash
npm run test:crud
npm run test:boundary
```

Execute both suites together:

```bash
npm test
```

### 9.5 Continuous Integration

Configure GitHub Actions to automatically execute API tests on pushes and pull requests to the main branch. Support manual workflow execution and report pipeline success or failure.

### 9.6 Test Execution Results

The following results were recorded during successful project execution:

| Metric | CRUD and Negative Tests | Boundary Value Tests | Total |
|---|---:|---:|---:|
| Iterations | 1 | 5 | 6 |
| Request Executions | 14 | 15 | 29 |
| Assertion Executions | 49 | 30 | 79 |
| Passed Assertions | 49 | 30 | 79 |
| Failed Assertions | 0 | 0 | 0 |
| Pass Rate | 100% | 100% | 100% |

**Total unique automated requests:** 17

**GitHub Actions Status:** Successfully executed, as confirmed during project implementation.

### 9.7 AI-Assisted Testing

Generative AI is used to assist with test case generation, test planning, test strategy preparation, and defect report drafting. AI-generated outputs are subject to human review and validation before adoption.

## Conclusion

The Restful Booker REST API automation project demonstrates a structured testing approach using Postman, Newman, JavaScript, and GitHub Actions. The framework supports repeatable API validation, data-driven testing, automated regression execution, and AI-assisted test documentation.

The recorded successful execution achieved 79 passing assertion executions with zero failures. These results represent the tested scenarios and do not guarantee complete API quality or production readiness.
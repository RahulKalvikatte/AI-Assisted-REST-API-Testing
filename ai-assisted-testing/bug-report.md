# Defect Report – Restful Booker REST API

## 1. Defect ID

**BUG-API-001**

## 2. Defect Title

Booking creation API accepts negative booking prices without input validation.

## 3. Defect Description

During automated boundary value testing of the Restful Booker API, the booking creation endpoint successfully accepted a negative value for the `totalprice` field.

The API returned HTTP 200 OK, generated a valid booking ID, and returned the submitted negative price in the response.

This behavior indicates a potential input validation gap if booking prices are required to be positive.

## 4. Test Environment

| Parameter | Details |
|---|---|
| Application | Restful Booker REST API |
| Base URL | https://restful-booker.herokuapp.com |
| Endpoint | /booking |
| HTTP Method | POST |
| Content Type | application/json |
| Testing Tools | Postman and Newman |
| Operating System | Windows |
| Test Environment | Public demo API |
| Testing Type | Boundary Value and Input Validation Testing |

## 5. Preconditions

- Restful Booker API is accessible.
- Postman or Newman is configured.
- A valid booking request body is available.
- The `totalprice` field is set to a negative integer.

## 6. Steps to Reproduce

1. Open Postman.
2. Create a POST request.
3. Enter the following endpoint:

   `https://restful-booker.herokuapp.com/booking`

4. Set the `Content-Type` header to `application/json`.
5. Enter valid booking details with `totalprice` set to `-1`.
6. Send the request.
7. Observe the HTTP status code and response body.
8. Verify whether a valid booking ID is generated.
9. Verify whether the response contains the submitted negative price.
10. Clean up the created test booking using an authenticated DELETE request.

## 7. Sample Request Body

The following is an illustrative request body for reproducing the observed behavior.

```json id="r4f3ab"
{
  "firstname": "Boundary",
  "lastname": "NegativePriceTest",
  "totalprice": -1,
  "depositpaid": true,
  "bookingdates": {
    "checkin": "2026-12-10",
    "checkout": "2026-12-15"
  },
  "additionalneeds": "Breakfast"
}
```

## 8. Expected Result

Assuming booking prices must be positive:

- The API should reject the negative booking price.
- An appropriate client error response, such as HTTP 400 Bad Request or HTTP 422 Unprocessable Content, should be returned.
- The response should contain a meaningful validation error message.
- No booking should be created.

**Requirement Note:** The positive-price constraint is an assumed business requirement and requires confirmation.

## 9. Actual Result

The API accepted the negative booking price successfully.

| Validation Parameter | Observed Result |
|---|---|
| HTTP Status Code | 200 OK |
| Booking Creation | Successful |
| Booking ID | Valid booking ID generated |
| Submitted Price | -1 |
| Returned Price | -1 |
| Input Rejected | No |

### Execution Evidence

The following information was recorded during Newman execution:

- Create Booking – Boundary Price returned HTTP 200 OK.
- Boundary booking ID validation passed.
- Returned price matched the submitted price.
- Newman logged: `Potential validation gap: API accepted price -1`
- The created boundary booking was successfully deleted.

The automated assertions passed because the boundary test was designed to observe and validate API behavior rather than enforce an unconfirmed positive-price requirement.

## 10. Suggested Severity and Priority

| Parameter | Suggested Classification |
|---|---|
| Severity | Medium |
| Priority | Medium |
| Defect Category | Input Validation |
| Reproducibility | Observed during automated boundary testing |

Severity and priority are provisional and may change based on confirmed business requirements and downstream impact.

## 11. Defect Status

**Open – Pending Requirement Confirmation**

**Classification:** Potential Input Validation Gap

The observation requires further investigation before being classified as a confirmed functional defect.

## 12. Potential Business Impact

If negative booking prices are not permitted, this behavior could result in:

- Invalid booking records.
- Incorrect billing calculations.
- Inaccurate financial reports.
- Data integrity issues.
- Unexpected behavior in downstream payment systems.

These impacts are hypothetical and have not been verified in the public demo API.

## 13. Recommended Resolution

Subject to business requirement confirmation:

- Implement server-side validation for the `totalprice` field.
- Define and enforce permitted minimum and maximum price values.
- Return an appropriate client error status for invalid prices.
- Provide meaningful validation error messages.
- Prevent invalid booking records from being created.
- Add automated regression assertions for the confirmed validation rules.

## 14. Retesting Approach

After the expected business behavior is confirmed and any required fix is implemented, execute the following scenarios.

| Test Case | Input | Proposed Expected Result |
|---|---:|---|
| Negative Price | -1 | Rejected |
| Zero Price | 0 | Based on confirmed requirements |
| Minimum Positive Price | 1 | Accepted if within the permitted range |
| Positive Price | 2 | Accepted if within the permitted range |
| Large Price | 999999 | Based on the confirmed maximum limit |

Additionally:

- Verify the returned HTTP status codes.
- Validate error response messages.
- Confirm rejected requests do not create booking records.
- Execute the existing CRUD regression suite.
- Execute the boundary value suite using Newman.
- Verify the GitHub Actions workflow result.

## Conclusion

The Restful Booker API accepted a negative booking price during automated boundary value testing. Although this behavior may indicate insufficient input validation, it cannot be classified as a confirmed defect without an established business requirement.

This report demonstrates exploratory API testing, boundary value analysis, defect documentation, AI-assisted bug reporting, and human validation of AI-generated testing deliverables.

---

**Report Preparation:** GenAI-assisted defect documentation based on observed Newman execution results.

**Review Status:** Requires human review and business requirement confirmation.
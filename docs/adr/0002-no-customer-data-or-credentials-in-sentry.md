# No customer data or credentials are sent to Sentry; staff identity is

Errors from the API and the web app are reported to Sentry, a third-party service. Reservations hold customer names and contact details, and every request carries a better-auth session cookie, while the Sentry SDK by default collects cookies, headers and request/response bodies. We decided that no customer data and no credentials ever leave for Sentry: cookies and bodies are not collected, tRPC procedure input is not attached to errors, and Session Replay is off. We accept that an error report then shows where it failed but not with which data. The staff member's identity (user id and name) is sent, because knowing who hit an error is useful and staff are not customers. Data already sent to a third party can't be taken back, so loosening this later needs a new decision.

## Consequences

- When debugging needs the failing input, reproduce it locally or with the staff member, not by turning on `attachRpcInput` or body collection.
- The API does not attach console output to errors (Sentry's console breadcrumbs are off there): API logs can contain upstream responses that name credentials. The full logs stay in Railway.
- Anything added to Sentry by hand (tags, context, breadcrumbs, log messages) must follow the same rule: ids, never customer names or contact details.
- No customer data in the `title`, `aria-label`, `alt`, `name` or `id` of an element. With every click, and with the timing of clicks, Sentry records which element was clicked and copies those attributes, even when there is no error and no replay. Text inside an element is not copied. For a hover text use `Tooltip`.
- Session Replay was on, with all text and inputs masked, until 2026-12-30. It was turned off because it also records page and link addresses with their query strings, which hold customer names and phone numbers (list search, a reservation created from a fitting), and no setting masks them all. Before turning it back on, move customer details out of the addresses and out of `href` attributes, which a replay records too.

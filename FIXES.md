# Fixes

## Bug 1: Server crashes on start
- File: src/models/ServiceRequest.js
- Why it happened: There was no comma after the priority field.
- Fix: Added the comma.

## Bug 2: Students can use admin routes
- File: src/middleware/auth.js
- Why it happened: The role check used = instead of ===, so it was always true.
- Fix: Changed it to ===.

## Bug 3: Request status can jump ahead
- File: src/utils/workflow.js
- Why it happened: Any later status was accepted.
- Fix: Only the very next status is accepted.

## Bug 4: Students can view others' requests
- File: src/routes/requests.js
- Why it happened: Viewing one request did not check the owner.
- Fix: Return 403 unless the user is the owner or an admin.

## Bug 5: Wrong unresolved counts
- File: src/routes/requests.js
- Why it happened: Closed requests were counted as unresolved.
- Fix: Count only Submitted, Assigned and In Progress.

## Bug 6: Password hash shown in responses
- File: src/models/User.js
- Why it happened: The full user record was returned.
- Fix: Remove the password when the user is converted to JSON.

## Bug 7: Error responses expose details
- File: src/middleware/errorHandler.js
- Why it happened: The stack trace was sent, and bad input could return 500.
- Fix: Removed the stack and return 400, 409 or a general 500 message.

## Warning: Duplicate index on email
- File: src/models/User.js
- Why it happened: The index was declared by unique: true and again by schema.index().
- Fix: Removed the schema.index() line.

# Security Specification

## Data Invariants
- The profile document in `settings/profile` must always have a valid `imageUrl`.
- Only the authenticated admin user can modify the profile.
- All visitors can read the profile photo.

## The Dirty Dozen Payloads
1. Create a profile without authentication: `PERMISSION_DENIED`
2. Update profile with another user's account: `PERMISSION_DENIED`
3. Update profile with invalid field types: `PERMISSION_DENIED`
4. Update profile with missing required fields: `PERMISSION_DENIED`
5. Inject a 2MB string into `imageUrl`: `PERMISSION_DENIED`
6. Change `updatedAt` to a future date manually: `PERMISSION_DENIED`
7. Delete the profile document: `PERMISSION_DENIED`
8. Update profile as an unverified user: `PERMISSION_DENIED`
9. Spoof admin by creating a document in `admins/` collection (not allowed by rules): `PERMISSION_DENIED`
10. Update profile without the `imageUrl` field: `PERMISSION_DENIED`
11. Update profile with extra "ghost" fields: `PERMISSION_DENIED`
12. Read profile as an unauthenticated visitor: `ALLOWED`

## Rules Configuration
- Admin: `mdh336963@gmail.com`
- Collection: `settings`
- Document: `profile`

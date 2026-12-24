# 08 — Manual Test Plan

## Scope
Basic manual checks only. No second database, separate staging project, load testing or 500-user test. Use draft records and remove temporary test content afterward.

## Admin authentication
- [ ] Single admin can sign in.
- [ ] Invalid credentials rejected.
- [ ] Unauthenticated admin page/API access rejected.
- [ ] Logout ends session.

## Content
For a representative content type:
- [ ] Create draft.
- [ ] Edit draft.
- [ ] Preview draft in admin.
- [ ] Publish and confirm correct public page displays it.
- [ ] Unpublish/delete and confirm public behavior.

## Media
- [ ] Upload multiple images.
- [ ] Choose cover image.
- [ ] Replace image.
- [ ] Delete unused image.
- [ ] Public images render.
- [ ] Unauthorized upload/delete is rejected.

## Publishing
- [ ] Draft hidden publicly.
- [ ] Coming Soon visible with label.
- [ ] Published visible normally.
- [ ] Scheduled item not published early.
- [ ] Scheduled item appears after scheduled trigger runs.

## Forms
- [ ] Submit Join Us application and find it in admin.
- [ ] Submit Contact Us message and find it in admin.
- [ ] Invalid inputs rejected clearly.
- [ ] Public users cannot read other submissions.

## Production smoke check
- [ ] Both domains load.
- [ ] Navigation works.
- [ ] Responsive layout checked.
- [ ] No critical console/server errors.
- [ ] DB and Storage work in production.

## Completion
Launch only after applicable checks pass and no critical security/data-loss issue remains.

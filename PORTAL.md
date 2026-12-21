# Freelancer Client Portal

Use Node 24 and run `npm install` once to update the starter lockfile, then `npm run dev`. Run `npm run lint` and `npm run build` before publishing.

## Take the guided tour

Choose **Take a tour** in the header. Use Next and Back or the left and right arrow keys. Escape, Skip tour and Finish return to the original tab. Run it again as Alex to see the freelancer instructions. Touring does not change approvals, upload files or post comments.

The milestone timeline flags unfinished work due within three calendar days and overdue work. It uses the device's local date. Select any milestone to inspect its current version and decisions.

## Try a review

1. As Mia Chen, open Forma → Brand guidelines. Enter a note and choose Request changes.
2. Switch to Alex Morgan in the header. Open Forma → Brand guidelines and read the note. Attach a JPEG, PNG or WebP up to 1.5 MB, enter a revision note and submit version 2.
3. Return to Mia, inspect the revised artwork, choose Approve and confirm. Three of the five Forma milestones should now be complete.
4. Switch to Noah Patel. Only Orbit should appear. Alex can access all three projects. Mia can access Forma and Fieldwork.
5. Refresh to check persistence. For two-tab testing, select the desired account in each tab. Tabs share project updates. A reload uses the last selected account.

## Design

The page provides one Redux Toolkit store per mounted portal. Dashboard and Review use the portal facade in features/portal/facade.ts. It selects the current account's projects, prepares the activity feed, checks for stale data and persists successful changes. The store validates membership, role, deliverable version and workflow status for each action. Each deliverable completes one milestone.

This localStorage demo has no authentication or server-side authorization. Anyone with browser access can switch roles or inspect browser storage. Use sample assets only. A revision replaces the previous image while keeping versioned notes and decisions. Storage limits vary by browser. Concurrent changes in separate tabs are best effort.

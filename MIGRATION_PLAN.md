# School website migration

The HTML and Tailwind reference is pinned to `1699c47`. The React and MUI baseline is `572104d`. Both use Vite. The reference has six HTML entry points, a shared asset directory, and standalone scripts for the menu, theme, Swiper, AOS and contact validation. The target uses a React Router layout, MUI components and local data modules. The reference exposes English pages and has no Arabic translation, API, authentication, or form delivery service. The migrated frontend supports RTL supplied through the document language or direction.

## Checklist

- [x] Audit the six reference pages, shared assets, behaviors, colors and fonts. Establish `mui-migration` from the current target history.
- [x] Confirm the target already uses MUI and has no Tailwind build dependency. Preserve the existing Home and About components.
- [x] Match the reference palette and typography, restore persistent light and dark modes, and configure Arabic typography and RTL support.
- [x] Restore the shared header, admissions banner and theme controls. Fix baseline footer lint.
- [x] Wire footer section links with the complete routes.
- [x] Verify Home hero, benefits, testimonials, FAQ and page cards. Restore missing interactions and original section anchors.
- [x] Verify About overview, mission and vision, awards, history and team. Check images, links, responsive layout and animations.
- [x] Complete Academics overview, special features, subjects and five gallery categories with original images and carousel controls.
- [x] Complete Admissions overview, six application steps and both fee tables.
- [x] Complete the Student Life overview, original benefits, six events and recognitions.
- [x] Complete Contact overview, contact information and student enquiry form. Match validation and local acknowledgement.
- [x] Run lint, production build and available tests. Verify navigation, forms, assets, controls and layout in a browser at 375, 768, 1024, 1440 and 1920 pixels. Compare against the original.
- [x] Document verification and publish the verified milestones to the target branch.

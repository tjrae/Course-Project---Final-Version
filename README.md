# Tyler Jacob Raeside — Technology Portfolio

CIS 124 Web Development I — Course Project, Final phase.

## Pages

- index.html — Introduction, skills, and interests
- resume.html — Education, work history, and skills
- projects.html — Coursework and accomplishments
- contact.html — Contact information and validated contact form
- styles.css — Shared styling for all four pages
- contact.js — Contact form validation

Open index.html in a browser to explore the site. The design uses a silver, charcoal, brick-red, and burnt-orange color palette, responsive navigation and project cards, a scrollable education table, and accessible keyboard focus styles. All pages share one external stylesheet.

## Validation

HTML: https://validator.w3.org/nu/
CSS: https://jigsaw.w3.org/css-validator/

The contact form uses HTML5 constraints and JavaScript inline validation, then submits valid entries by POST to the zyBooks form viewer. This is a classroom demonstration, not a real account system; use sample data and a unique demonstration password.

The original final version passed W3C HTML and CSS validation with zero errors and warnings. Recheck the validators after making changes.

## Manual checks after editing

1. Open `index.html` and follow all four navigation links. Check that the active page is highlighted.
2. Resize the browser to a narrow phone-sized window. Check the cards, form and education table.
3. Open the resume and use the browser's print preview to check the printed layout.
4. Open the contact form and submit it empty. Check that the first invalid field receives focus and an error appears.
5. Correct a field, make it invalid again, and check that the error returns. Test a mismatched password confirmation as well.
6. Use only sample information to test the form viewer; it is not a real contact inbox.

## Branch history

This branch is a retrospective reorganization of the completed project, grouped into topic-based commits. It was reconstructed after the original development; the original chronological commit history remains on `main`.

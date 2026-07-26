---
title: "FoxMed Clinic"
tier: "featured"
method: "POST"
endpoint: "/foxmed/patients"
status: "200 OK"
year: "2022"
role: "WordPress developer — Google Sheets API integration"
context: "Horizon Web Solutions · medical clinic, Searcy, Arkansas"
summary: "A working medical practice's site, where the interesting part is not the design — it's the new-patient form that writes straight into the staff's spreadsheet through the Google Sheets API."
problem: "The clinic collected new-patient details on paper and retyped them into a spreadsheet by hand. Every transcription was a chance to lose a phone number or an insurance ID, and staff time went to copying data instead of scheduling patients."
built: "A new-patient sign-up form on the homepage — name, date of birth, insurance, email, phone, address — wired to the Google Sheets API so a submission lands as a row in the sheet the front desk already worked in. No new tool to learn, no export step, no retyping. The rest of the site is a responsive, SEO-optimized WordPress and Elementor build."
hard: "Fitting an API integration into a page-builder site without making it fragile. The write path had to validate input before it ever reached the sheet and fail in a way the front desk would notice, because a form that silently drops a patient is worse than the paper it replaced."
stack: ["Google Sheets API", "WordPress", "Elementor", "PHP", "JavaScript"]
image: "/img/projects/fox-med.png"
liveDemo: "https://foxmedclinic.com/"
order: 3
---

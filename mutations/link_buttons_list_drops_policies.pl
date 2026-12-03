# Take the policies table's "remove override" off the link buttons' list (the last selector at rest, two on hover).
s/,\n#page-wrapper #page \.local-evidencehub-competencies \.btn-link \{\n    text-decoration: none;/ {\n    text-decoration: none;/;
s/^#page-wrapper #page \.local-evidencehub-competencies \.btn-link:hover,\n//m;
s/,\n#page-wrapper #page \.local-evidencehub-competencies \.btn-link:focus \{/ {/;

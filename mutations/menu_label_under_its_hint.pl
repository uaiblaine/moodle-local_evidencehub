# Let a menu's label narrow under its longest word.
s/(\.local-evidencehub-rview-menu-label \{\n    flex: 1 1 auto;\n)/$1    min-width: 0;\n/;

# Take the position off the matrix's box, so its cells' visually hidden texts escape the clip.
s/(\.local-evidencehub-matrix-scroll \{\n[^}]*overflow-x: auto;\n)    position: relative;\n/$1/;

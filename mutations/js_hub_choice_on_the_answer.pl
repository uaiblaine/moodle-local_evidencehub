# Build a filter on the last answer, not on the choice before it: the first of two is dropped.
s/withChoice\(wanted\.current \?\? filters, /withChoice(filters, /g;

# Forget a write that failed: its retry only reads.
s/failed\.current\[key\] = again;/void again;/;

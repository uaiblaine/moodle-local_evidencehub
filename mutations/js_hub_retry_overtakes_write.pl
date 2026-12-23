# Let a retry read while a write waits.
s/if \(writes\.current > 0\) \{(\s+owe\(what\);\s+return;\s+\}\s+if \(what\.rows\))/if (what === null) {$1/;

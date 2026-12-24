# Ask core for the worker's menu only with viewdetails, though messaging alone fills it.
s/if \(!empty\(\$CFG->messaging\) \|\| has_capability\(/if (has_capability(/;

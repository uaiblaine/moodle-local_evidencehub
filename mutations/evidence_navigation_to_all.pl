# Ask core for the worker's menu whoever the viewer is, the profile's reader or not.
s/if \(!empty\(\$CFG->messaging\) \|\| has_capability\('moodle\/user:viewdetails', \$context\)\) \{/if (true) {/;

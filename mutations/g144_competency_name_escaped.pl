s/\['name' => plaintext::format\(\$record->shortname, \$context\)\]/['name' => format_string(\$record->shortname, true, ['context' => \$context])]/;

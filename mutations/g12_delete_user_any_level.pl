s/if \(self::subject_of\(\$context, \$userid\) === \$userid\) \{(\s+static::delete_worker)/if ((int) \$context->instanceid === \$userid) {$1/;

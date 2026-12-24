s/if \(self::subject_of\(\$context, \$userid\) === \$userid\) \{
                static::delete_worker\(\$userid\);/if (self::subject_of(\$context, \$userid) !== null) {
                static::delete_worker((int) \$context->instanceid);/;

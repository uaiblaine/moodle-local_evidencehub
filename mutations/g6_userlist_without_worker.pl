s/if \(self::subject_of\(\$context, \(int\) \$userid\) === \(int\) \$userid\) \{
                static::delete_worker\(\(int\) \$userid\);/if (self::subject_of(\$context, (int) \$userid) !== null) {
                static::delete_worker((int) \$context->instanceid);/;

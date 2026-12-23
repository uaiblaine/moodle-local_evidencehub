# Answer a failed read over an empty list with "nothing matches".
s/if \(error && \(!loaded \|\| total === 0\)\)/if (error && !loaded)/;

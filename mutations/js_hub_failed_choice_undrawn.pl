# Undraw a choice whose write failed, with the next answer.
s/if \(!failed\.current\[FILTERS\]\) \{/if (failed.current !== null) {/;

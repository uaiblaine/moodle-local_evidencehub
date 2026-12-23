# Undraw the columns or the accounts whose write failed, with the next answer.
s/if \(!failed\.current\[PREFERENCE\]\) \{/if (failed.current !== null) {/;

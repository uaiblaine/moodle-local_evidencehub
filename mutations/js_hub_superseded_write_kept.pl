# Keep a failed write a newer one of its kind has replaced.
s/if \(newest\.current\[key\] === again\) \{/if (newest.current[key]) {/;

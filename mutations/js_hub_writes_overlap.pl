# Send the writes at once: the older may land last.
s/queued\.current === 0 \? write\(\) : queue\.current\.then\(write\)/write()/;

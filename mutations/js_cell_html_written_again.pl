# Draw a cell anew at every render: React writes its HTML again and the link pressed is gone.
s/export const Html = memo\(Drawn\);/export const Html = Drawn;/;

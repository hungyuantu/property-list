(xmldecl) @preproc
(doctype) @tag.doctype

; Tags only delimit elements, like brackets in JSON, so they take the bracket color.
(tag) @punctuation.bracket

(key (text) @property)

(string (text) @string)
(data (text) @string.special)
(date (text) @string.special)

["true" "false"] @boolean

(real (text) @number)
(integer (text) @number)

(comment) @comment

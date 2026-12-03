(xmldecl) @preproc
(doctype) @tag.doctype

; Tags only delimit values, like brackets in JSON, so they take the bracket color.
(tag) @punctuation.bracket

(key (text) @property)

(string (text) @string)
[(data (text)) (date (text))] @string.special

["true" "false"] @boolean

[(real (text)) (integer (text))] @number

(comment) @comment

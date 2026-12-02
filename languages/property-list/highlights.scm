(xmldecl) @preproc
(doctype) @tag.doctype
(comment) @comment
(tag) @punctuation.bracket
["true" "false"] @boolean

(key (text) @property)
(string (text) @string)
[(data (text)) (date (text))] @string.special
[(real (text)) (integer (text))] @number

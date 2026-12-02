const tag = name => alias(name, sym("tag"));

const rules = {
	document: $ => seq(optional($.xmldecl), optional($.doctype), $.plist),

	xmldecl: _ => /<\?xml[^?]*\?>/,
	doctype: _ => /<!DOCTYPE[^>]*>/,

	_objc: $ => choice($.array, $.dict, $.string, $.data, $.date, $.true, $.false, $.real, $.integer),
	plist: $ => seq(tag(/<plist[^>]*>/), $._objc, tag("</plist>")),

	array: $ => choice(tag("<array/>"), seq(tag("<array>"), repeat($._objc), tag("</array>"))),
	dict: $ => choice(tag("<dict/>"), seq(tag("<dict>"), repeat($.pair), tag("</dict>"))),
	pair: $ => seq($.key, $._objc),
	key: $ => seq(tag("<key>"), repeat($.text), tag("</key>")),

	string: $ => choice(tag("<string/>"), seq(tag("<string>"), repeat($.text), tag("</string>"))),
	data: $ => seq(tag("<data>"), repeat($.text), tag("</data>")),
	date: $ => seq(tag("<date>"), repeat($.text), tag("</date>")),

	// split so the name can be highlighted as a boolean apart from the brackets around it
	true: _ => seq(tag("<"), token.immediate("true"), tag("/>")),
	false: _ => seq(tag("<"), token.immediate("false"), tag("/>")),

	real: $ => seq(tag("<real>"), repeat($.text), tag("</real>")),
	integer: $ => seq(tag("<integer>"), repeat($.text), tag("</integer>")),

	comment: _ => /<!--([^-]|-[^-])*-->/,
	text: _ => /[^<\s]([^<]*[^<\s])?/,
};

export default grammar({ name: "property_list", extras: $ => [/\s/, $.comment], rules });

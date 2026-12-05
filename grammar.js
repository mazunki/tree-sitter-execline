// execline as execlineb lexes it: words, quoted strings and { } blocks
// variables are substituted by commands, not the lexer, but highlighting them helps

const TEXT = /[^\s"$\\]+/;
const VARIABLE = /\$(\{[^}\s]*\}|[A-Za-z_][A-Za-z0-9_]*|[0-9]+|[@#?!])/;
const ESCAPE = /\\(.|\n)/;

module.exports = grammar({
  name: 'execline',

  extras: $ => [/\s/, $.comment],

  rules: {
    program: $ => seq(optional($.shebang), repeat($._item)),

    shebang: _ => token(prec(1, /#!.*/)),
    comment: _ => token(/#.*/),

    _item: $ => choice($.word, $.block),

    block: $ => seq('{', repeat($._item), '}'),

    // a word is pieces glued together without whitespace, as in foo"bar"$x
    word: $ => prec.right(seq($._piece, repeat($._glued_piece))),

    _piece: $ => choice(
      $.text,
      $.variable,
      $.escape_sequence,
      $.string,
      alias('$', $.text),
    ),

    _glued_piece: $ => choice(
      alias(token.immediate(TEXT), $.text),
      alias(token.immediate(VARIABLE), $.variable),
      alias(token.immediate(ESCAPE), $.escape_sequence),
      alias($._glued_string, $.string),
      alias(token.immediate('$'), $.text),
    ),

    text: _ => TEXT,
    variable: _ => VARIABLE,
    escape_sequence: _ => ESCAPE,

    string: $ => seq('"', repeat($._string_piece), '"'),
    _glued_string: $ => seq(token.immediate('"'), repeat($._string_piece), '"'),

    _string_piece: $ => choice(
      $.string_content,
      alias(token.immediate(VARIABLE), $.variable),
      alias(token.immediate(ESCAPE), $.escape_sequence),
      alias(token.immediate('$'), $.string_content),
    ),

    string_content: _ => token.immediate(prec(1, /[^"\\$]+/)),
  },
});

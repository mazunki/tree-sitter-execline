(shebang) @preproc
(comment) @comment

["{" "}"] @punctuation.bracket

(string) @string
(escape_sequence) @string.escape
(variable) @variable

((word . (text) @number .)
  (#match? @number "^[0-9]+$"))

((word . (text) @attribute .)
  (#match? @attribute "^-"))

; execline's own programs
((word . (text) @keyword .)
  (#match? @keyword "^(background|backtick|case|cd|define|dollarat|elgetopt|elgetpositionals|elglob|eltest|emptyenv|envfile|exec|execlineb|execline-cd|execline-umask|exit|export|export-array|fdblock|fdclose|fdmove|fdreserve|fdswap|forbacktickx|foreground|forstdin|forx|getcwd|getpid|heredoc|homeof|if|ifelse|ifte|ifthenelse|importas|loopwhilex|multidefine|multisubstitute|pipeline|piperw|posix-cd|posix-umask|redirfd|runblock|shift|trap|tryexec|umask|unexport|wait|withstdinas)$"))

; anything else that starts a block runs as a program
(block .
  (word . (text) @function .)
  (#not-match? @function "^[0-9]+$")
  (#not-match? @function "^(background|backtick|case|cd|define|dollarat|elgetopt|elgetpositionals|elglob|eltest|emptyenv|envfile|exec|execlineb|execline-cd|execline-umask|exit|export|export-array|fdblock|fdclose|fdmove|fdreserve|fdswap|forbacktickx|foreground|forstdin|forx|getcwd|getpid|heredoc|homeof|if|ifelse|ifte|ifthenelse|importas|loopwhilex|multidefine|multisubstitute|pipeline|piperw|posix-cd|posix-umask|redirfd|runblock|shift|trap|tryexec|umask|unexport|wait|withstdinas)$"))

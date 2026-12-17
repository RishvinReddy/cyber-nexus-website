import type { LearningModulePath } from "@/content/learning-modules/types";

export const bashScriptsForSolvers: LearningModulePath = {
  slug: "bash-scripts-for-solvers",
  title: "Bash Scripts for Solvers",
  level: "beginner",
  category: "Programming",
  summary:
    "Build command-line scripts using shell variables, loops, conditions, pipes, and text-processing tools.",
  description:
    "Shell scripting turns repetitive terminal commands into reproducible workflows. This path covers Bash variables, quoting, conditionals, loops, exit codes, pipes, and core Unix filters such as grep, awk, sed, sort, and xargs.",
  prerequisites: ["Linux System Basics"],
  outcomes: [
    "Write defensive Bash scripts with strict error handling",
    "Quote variables safely to avoid word-splitting bugs",
    "Use conditionals, loops, functions, and exit codes",
    "Chain grep, cut, awk, sed, sort, and uniq to transform output",
  ],
  labSafety:
    "Test all shell scripts inside /tmp or a dedicated lab folder so accidental file overwrites never affect system files.",
  modules: [
    {
      slug: "script-foundations-and-quoting",
      title: "Script Foundations & Quoting",
      description:
        "Set up safe script headers, variables, arguments, and quoting rules.",
      lessonSlugs: [
        "shebang-permissions-and-strict-mode",
        "variables-and-quoting-rules",
        "positional-arguments-and-usage",
        "exit-codes-and-chaining",
      ],
    },
    {
      slug: "control-flow-and-functions",
      title: "Control Flow & Functions",
      description:
        "Branch on file tests, loop over inputs, and structure reusable functions.",
      lessonSlugs: [
        "conditionals-and-test-brackets",
        "for-and-while-read-loops",
        "case-statements-and-flags",
        "functions-and-local-variables",
      ],
    },
    {
      slug: "pipes-and-unix-text-filters",
      title: "Pipes & Unix Text Filters",
      description:
        "Extract, transform, and summarize text streams cleanly.",
      lessonSlugs: [
        "redirection-stdin-stdout-stderr",
        "grep-and-extended-regex",
        "cut-tr-sort-and-uniq",
        "awk-column-processing",
        "sed-stream-editing",
      ],
    },
    {
      slug: "batch-automation-and-capstone",
      title: "Batch Automation & Capstone",
      description:
        "Process files safely with find and xargs and build a solver helper.",
      lessonSlugs: [
        "safe-find-and-xargs-null-sep",
        "bash-solver-pipeline-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "shebang-permissions-and-strict-mode",
      title: "Shebangs, Permissions & Strict Mode",
      summary:
        "Start every Bash script with a proper shebang and fail-fast safety options.",
      minutes: 12,
      objectives: [
        "Explain #!/usr/bin/env bash and chmod +x",
        "Understand what set -euo pipefail protects against",
      ],
      sections: [
        {
          heading: "Defensive Script Headers",
          paragraphs: [
            "By default, Bash keeps running after a command fails and expands undefined variables to empty strings. Adding set -euo pipefail makes scripts exit on errors (-e), fail on unset variables (-u), and catch failures inside pipelines (-o pipefail).",
          ],
          code: `#!/usr/bin/env bash\nset -euo pipefail\n\necho "Running with Bash $BASH_VERSION"`,
        },
      ],
      lab: {
        title: "Create and Run a Strict Bash Script",
        steps: [
          "Create /tmp/hello.sh with #!/usr/bin/env bash and set -euo pipefail.",
          "Run chmod +x /tmp/hello.sh and execute /tmp/hello.sh.",
        ],
        expectedOutcome: "Executable script runs cleanly under strict mode.",
      },
      check: {
        question: "What does set -u do in a Bash script?",
        options: [
          "Runs commands as root",
          "Treats unset variables as an error instead of expanding to empty string",
          "Unsets all environment variables",
          "Disables pipes",
        ],
        correctIndex: 1,
        explanation:
          "set -u (nounset) prevents silent bugs caused by typos in variable names.",
      },
    },
    {
      slug: "variables-and-quoting-rules",
      title: "Variables, Expansion & Quoting Rules",
      summary:
        "Prevent word splitting and globbing bugs by quoting variable expansions.",
      minutes: 14,
      objectives: [
        "Distinguish single quotes '...' from double quotes \"...\"",
        "Always quote \"$var\" when filenames or values may contain spaces",
      ],
      sections: [
        {
          heading: "Single vs. Double Quotes",
          paragraphs: [
            "Single quotes preserve every character literally. Double quotes allow variable ($var) and command ($(...)) expansion while still protecting against word splitting and wildcard expansion.",
            "Note that variable assignment in Bash allows no spaces around '=': name=\"Cyber Nexus\" works, while name = \"Cyber Nexus\" tries to run a command called name.",
          ],
          code: `target="my report.txt"\necho "Inspecting: $target"\necho 'Literal string: $target'`,
        },
      ],
      lab: {
        title: "Observe Quoted vs. Unquoted Expansion",
        steps: [
          "Set file='a b.txt' in bash and compare printf '[%s]\\n' $file vs. printf '[%s]\\n' \"$file\".",
          "Notice how unquoted expansion splits into two arguments while quoted expansion stays one.",
        ],
        expectedOutcome: "Clear understanding of why \"$var\" quoting is essential.",
      },
      check: {
        question: "Which assignment is valid syntax in Bash?",
        options: [
          "count = 5",
          "count=5",
          "$count=5",
          "let count == 5",
        ],
        correctIndex: 1,
        explanation:
          "Bash variable assignments must not have spaces around the '=' sign.",
      },
    },
    {
      slug: "positional-arguments-and-usage",
      title: "Positional Arguments & Usage Checks",
      summary:
        "Accept command-line arguments with $1, $@, and $# and validate inputs early.",
      minutes: 13,
      objectives: [
        "Read $1, $2, $# (count), and \"$@\" (all arguments)",
        "Print a clear usage message to stderr when required arguments are missing",
      ],
      sections: [
        {
          heading: "Handling Script Inputs",
          paragraphs: [
            "Positional parameters $1, $2, ... hold arguments passed to your script. $# gives the argument count, and \"$@\" preserves each argument separately even if it contains spaces.",
          ],
          code: `if [[ $# -lt 1 ]]; then\n  echo "Usage: $0 <input-file>" >&2\n  exit 1\nfi\ninput_file="$1"`,
        },
      ],
      lab: {
        title: "Add Usage Validation to a Script",
        steps: [
          "Write a script that checks if $# -lt 1 and prints Usage to stderr (&2) before exiting 1.",
          "Test it with zero arguments and with one argument.",
        ],
        expectedOutcome: "Clean usage error on missing args and exit code 1.",
      },
      check: {
        question: "What does \"$@\" expand to inside a Bash script?",
        options: [
          "The number of arguments",
          "Each positional argument as a separate quoted word",
          "The script's exit code",
          "The current directory",
        ],
        correctIndex: 1,
        explanation:
          "\"$@\" expands each positional parameter individually, preserving spaces inside arguments.",
      },
    },
    {
      slug: "exit-codes-and-chaining",
      title: "Exit Codes, $? & Logical Chaining",
      summary:
        "Interpret command status codes and chain steps with && and ||.",
      minutes: 12,
      objectives: [
        "Explain 0 (success) vs. non-zero (failure) exit statuses",
        "Use && and || appropriately without masking unexpected errors",
      ],
      sections: [
        {
          heading: "Status Codes Drive Shell Logic",
          paragraphs: [
            "Every Unix command returns an exit status from 0 to 255 in $?. Zero means success; any non-zero value indicates failure or a negative test (for example, grep returns 1 when no lines match).",
            "cmd1 && cmd2 runs cmd2 only if cmd1 succeeded; cmd1 || cmd2 runs cmd2 only if cmd1 failed.",
          ],
          code: `grep -q "ERROR" /tmp/hello.sh && echo "Found" || echo "No matches"`,
        },
      ],
      lab: {
        title: "Inspect Exit Statuses",
        steps: [
          "Run true; echo $? and false; echo $? in your shell.",
          "Run grep -q 'nonexistent_token_xyz' /etc/hosts; echo $? to observe exit code 1.",
        ],
        expectedOutcome: "Observed 0 for success and 1 for non-matching grep.",
      },
      check: {
        question: "In POSIX shells, what exit code indicates a command succeeded?",
        options: ["1", "0", "200", "-1"],
        correctIndex: 1,
        explanation: "Exit status 0 always indicates success; non-zero indicates an error or false condition.",
      },
    },
    {
      slug: "conditionals-and-test-brackets",
      title: "Conditionals & File Test Operators",
      summary:
        "Use [[ ... ]] for safe string, integer, and filesystem checks in Bash.",
      minutes: 14,
      objectives: [
        "Prefer [[ ... ]] over [ ... ] in Bash scripts",
        "Use -f, -d, -r, -z, -n, and -eq/-lt operators",
      ],
      sections: [
        {
          heading: "Testing Files and Strings",
          paragraphs: [
            "Bash's [[ ... ]] keyword avoids many word-splitting pitfalls of legacy [ ... ] and supports regex matching (=~) and logical && / || inside the brackets.",
            "Common file checks: -f (regular file), -d (directory), -s (non-empty file), -x (executable).",
          ],
          code: `if [[ -f "$1" && -s "$1" ]]; then\n  echo "Non-empty file"\nelif [[ -d "$1" ]]; then\n  echo "Directory"\nfi`,
        },
      ],
      lab: {
        title: "Write a Path Classifier Snippet",
        steps: [
          "Test [[ -d /tmp ]] && echo dir and [[ -f /etc/hosts ]] && echo file in bash.",
          "Check [[ -z \"\" ]] && echo empty to verify empty-string testing.",
        ],
        expectedOutcome: "Accurate file and string conditional evaluations.",
      },
      check: {
        question: "Which test checks whether a regular file exists?",
        options: ["-d", "-f", "-z", "-n"],
        correctIndex: 1,
        explanation:
          "-f tests for an existing regular file, whereas -d tests for a directory.",
      },
    },
    {
      slug: "for-and-while-read-loops",
      title: "For Loops & Safe while IFS= read -r",
      summary:
        "Iterate over file lists and read lines safely without mangling backslashes or spaces.",
      minutes: 15,
      objectives: [
        "Loop over arrays and globs safely with for item in ...",
        "Use while IFS= read -r line; do ... done < file to read files reliably",
      ],
      sections: [
        {
          heading: "Reading Lines Without Surprises",
          paragraphs: [
            "Using for line in $(cat file) breaks on every space in the file. Instead, pipe or redirect into while IFS= read -r line: IFS= preserves leading/trailing whitespace, and -r prevents backslash escaping.",
          ],
          code: `while IFS= read -r line; do\n  printf 'Line: %s\\n' "$line"\ndone < /etc/hosts`,
        },
      ],
      lab: {
        title: "Read Lines Preserving Spaces",
        steps: [
          "Create /tmp/lines.txt with leading spaces and a backslash.",
          "Read it using while IFS= read -r line; do printf '[%s]\\n' \"$line\"; done < /tmp/lines.txt.",
        ],
        expectedOutcome: "Leading spaces and backslashes preserved verbatim.",
      },
      check: {
        question: "What does the -r flag do in 'read -r line'?",
        options: [
          "Reads the file in reverse",
          "Prevents backslashes from acting as escape characters",
          "Requires root permissions",
          "Removes spaces automatically",
        ],
        correctIndex: 1,
        explanation:
          "-r treats backslashes literally instead of escaping the next character.",
      },
    },
    {
      slug: "case-statements-and-flags",
      title: "Case Statements & Simple Flag Parsing",
      summary:
        "Dispatch subcommands and parse --help or -v flags cleanly with case and getopts.",
      minutes: 13,
      objectives: [
        "Write multi-branch case ... esac blocks",
        "Parse short flags with a while getopts loop",
      ],
      sections: [
        {
          heading: "Clean Command Dispatch",
          paragraphs: [
            "When branching on a string or subcommand, case is cleaner than long elif chains and supports wildcard patterns like *.log|*.txt.",
          ],
          code: `case "\${1:-}" in\n  -h|--help) echo "Help text" ;;\n  *.json)    echo "JSON input" ;;\n  *)         echo "Other input" ;;\nesac`,
        },
      ],
      lab: {
        title: "Add a --help Branch with case",
        steps: [
          "Write a small script using case \"${1:-}\" in -h|--help) ... ;; *) ... ;; esac.",
          "Test with --help and with an arbitrary filename.",
        ],
        expectedOutcome: "Clean pattern-based dispatch.",
      },
      check: {
        question: "What terminates a case block in Bash?",
        options: ["endcase", "esac", "done", "fi"],
        correctIndex: 1,
        explanation: "Bash closes case blocks with 'esac' (case spelled backwards).",
      },
    },
    {
      slug: "functions-and-local-variables",
      title: "Functions & Local Variable Scope",
      summary:
        "Modularize scripts with functions and protect global state using local.",
      minutes: 12,
      objectives: [
        "Define functions and pass arguments ($1, $2) into them",
        "Use local variables so helper functions do not overwrite caller state",
      ],
      sections: [
        {
          heading: "Avoid Global Variable Collisions",
          paragraphs: [
            "Variables in Bash are global by default, even inside functions. Always declare helper variables with local inside functions so nested calls never clobber each other.",
          ],
          code: `log_info() {\n  local msg="$1"\n  printf '[INFO] %s\\n' "$msg"\n}\nlog_info "Starting check"`,
        },
      ],
      lab: {
        title: "Test local vs. Global Scope",
        steps: [
          "Define a function that sets local x=99 after setting x=1 outside.",
          "Verify that x remains 1 after the function returns.",
        ],
        expectedOutcome: "Outer variable x remains untouched.",
      },
      check: {
        question: "What happens to a variable declared inside a Bash function without 'local'?",
        options: [
          "It is automatically local to the function",
          "It modifies or creates a global variable visible outside the function",
          "Bash raises a syntax error",
          "It is exported to child processes automatically",
        ],
        correctIndex: 1,
        explanation:
          "Bash variables are global unless explicitly declared with 'local' inside a function.",
      },
    },
    {
      slug: "redirection-stdin-stdout-stderr",
      title: "Standard Streams & Redirection",
      summary:
        "Separate normal output (stdout) from diagnostics (stderr) and redirect cleanly.",
      minutes: 13,
      objectives: [
        "Distinguish fd 0 (stdin), fd 1 (stdout), and fd 2 (stderr)",
        "Use >, >>, 2>, and 2>&1 accurately",
      ],
      sections: [
        {
          heading: "Keep Data and Errors Separate",
          paragraphs: [
            "Pipes connect stdout (fd 1) of one command to stdin (fd 0) of the next. Sending error messages to stderr (>&2) keeps data pipelines clean while still showing diagnostics on screen.",
          ],
          code: `echo "data row" > /tmp/out.txt\necho "warning" >&2\nls /nonexistent_path > /tmp/out.txt 2>&1 || true`,
        },
      ],
      lab: {
        title: "Separate stdout and stderr",
        steps: [
          "Run (echo out; echo err >&2) > /tmp/only_out.txt 2> /tmp/only_err.txt.",
          "Inspect both files to confirm stdout and stderr were split cleanly.",
        ],
        expectedOutcome: "Two separate files holding stdout and stderr respectively.",
      },
      check: {
        question: "Which file descriptor represents standard error (stderr)?",
        options: ["0", "1", "2", "3"],
        correctIndex: 2,
        explanation: "0 is stdin, 1 is stdout, and 2 is stderr.",
      },
    },
    {
      slug: "grep-and-extended-regex",
      title: "Searching Streams with grep -E",
      summary:
        "Filter logs and source trees quickly using extended regex and context flags.",
      minutes: 14,
      objectives: [
        "Use grep -E, -i, -v (invert), -n (line number), and -c (count)",
        "Combine grep with pipes to narrow down noisy output",
      ],
      sections: [
        {
          heading: "Fast Pattern Filtering",
          paragraphs: [
            "grep -E enables extended regular expressions (+, ?, |, ()) without needing extra backslashes. Adding -v inverts the match to strip out comment lines or known noise.",
          ],
          code: `grep -En 'ERROR|WARN' /tmp/stream_test.log || true\ngrep -Ev '^#|^$' /etc/hosts | head -n 5`,
        },
      ],
      lab: {
        title: "Filter Comments and Blank Lines",
        steps: [
          "Run grep -Ev '^#|^$' /etc/hosts to display only active host mappings.",
          "Add -n to inspect original line numbers.",
        ],
        expectedOutcome: "Only non-comment, non-blank lines displayed.",
      },
      check: {
        question: "What does grep -v do?",
        options: [
          "Prints version info",
          "Inverts the match, printing lines that do NOT match the pattern",
          "Enables verbose debugging",
          "Searches recursively",
        ],
        correctIndex: 1,
        explanation: "grep -v selects non-matching lines.",
      },
    },
    {
      slug: "cut-tr-sort-and-uniq",
      title: "Frequency Pipelines with cut, tr, sort & uniq",
      summary:
        "Slice fields, normalize case, sort, and count unique items in one pipeline.",
      minutes: 14,
      objectives: [
        "Extract delimited columns with cut -d and -f",
        "Use sort | uniq -c | sort -nr to build frequency tables",
      ],
      sections: [
        {
          heading: "The Classic Unix Frequency Pipeline",
          paragraphs: [
            "uniq only collapses adjacent duplicate lines, so it almost always follows sort. Chaining sort | uniq -c | sort -nr ranks the most frequent values in seconds.",
          ],
          code: `printf "200\\n404\\n200\\n500\\n200\\n" | sort | uniq -c | sort -nr`,
        },
      ],
      lab: {
        title: "Rank Delimited Fields",
        steps: [
          "Pipe 'a:200\\nb:404\\nc:200' through cut -d: -f2 | sort | uniq -c | sort -nr.",
          "Verify 200 appears at the top with count 2.",
        ],
        expectedOutcome: "Descending frequency table of status codes.",
      },
      check: {
        question: "Why must 'sort' usually run before 'uniq -c'?",
        options: [
          "uniq only merges adjacent identical lines",
          "uniq refuses to run without sort",
          "sort converts text to UTF-8",
          "uniq deletes numbers otherwise",
        ],
        correctIndex: 0,
        explanation:
          "uniq compares consecutive lines only, so sorting groups identical values together first.",
      },
    },
    {
      slug: "awk-column-processing",
      title: "Column Processing & Summaries with awk",
      summary:
        "Filter rows and compute sums or averages across whitespace-separated columns.",
      minutes: 15,
      objectives: [
        "Select whitespace-separated fields ($1, $NF) with awk",
        "Use pattern { action } blocks and END summaries",
      ],
      sections: [
        {
          heading: "Beyond cut",
          paragraphs: [
            "Unlike cut, awk splits on arbitrary runs of whitespace by default, supports numeric comparisons ($3 > 400), and maintains accumulators across lines with an END block.",
          ],
          code: `printf "alice 10\\nbob 25\\ncarol 15\\n" | awk '$2 >= 15 { sum += $2; print $1 } END { print "Total:", sum }'`,
        },
      ],
      lab: {
        title: "Sum a Numeric Column with awk",
        steps: [
          "Feed 3 rows of 'name value' into awk and print rows where value > 10.",
          "Add an END block that prints the total sum.",
        ],
        expectedOutcome: "Filtered names plus computed total.",
      },
      check: {
        question: "In awk, what does $NF represent?",
        options: [
          "The first field",
          "The last field on the current line",
          "The total number of lines",
          "The filename",
        ],
        correctIndex: 1,
        explanation:
          "NF is the number of fields on the current record, so $NF accesses the last field.",
      },
    },
    {
      slug: "sed-stream-editing",
      title: "Stream Transformations with sed",
      summary:
        "Perform targeted search-and-replace and line-range extraction in pipelines.",
      minutes: 13,
      objectives: [
        "Use sed 's/old/new/g' with custom delimiters like |",
        "Print specific line ranges with sed -n '10,20p'",
      ],
      sections: [
        {
          heading: "Clean Substitutions",
          paragraphs: [
            "sed transforms text on the fly. When patterns contain slashes (like file paths or URLs), switch the delimiter to | or # (e.g., sed 's|/var/log|/tmp|g') to avoid escaping every slash.",
          ],
          code: `printf "http://example.com/a\\n" | sed 's|http://|https://|'\nseq 1 10 | sed -n '3,5p'`,
        },
      ],
      lab: {
        title: "Extract Line Ranges and Replace Text",
        steps: [
          "Run seq 1 20 | sed -n '5,8p' to extract lines 5 through 8.",
          "Replace '/tmp/' with '/var/' in a sample string using | as the sed delimiter.",
        ],
        expectedOutcome: "Lines 5–8 printed and path rewritten cleanly.",
      },
      check: {
        question: "What does the 'g' flag at the end of sed 's/foo/bar/g' do?",
        options: [
          "Runs globally across all files on disk",
          "Replaces all occurrences on each line instead of only the first",
          "Ignores case",
          "Deletes matching lines",
        ],
        correctIndex: 1,
        explanation:
          "Without 'g', sed's s/// command replaces only the first match on each line.",
      },
    },
    {
      slug: "safe-find-and-xargs-null-sep",
      title: "Safe Batching with find -print0 & xargs -0",
      summary:
        "Pass filenames containing spaces or special characters safely between find and xargs.",
      minutes: 14,
      objectives: [
        "Use find ... -print0 | xargs -0 to avoid whitespace bugs",
        "Use -I{} or -n1 when running one command per item",
      ],
      sections: [
        {
          heading: "Null-Delimited Pipelines",
          paragraphs: [
            "Filenames in Linux can contain spaces or newlines, which break normal newline-separated xargs. Pairing find -print0 with xargs -0 uses NUL (\\0) bytes as delimiters—the only byte forbidden in POSIX filenames.",
          ],
          code: `find /tmp -maxdepth 1 -name '*.txt' -print0 | xargs -0 -r wc -l`,
        },
      ],
      lab: {
        title: "Count Lines Across Files Safely",
        steps: [
          "Create '/tmp/space file.txt' with two lines of text.",
          "Run find /tmp -maxdepth 1 -name 'space*.txt' -print0 | xargs -0 -r wc -l.",
        ],
        expectedOutcome: "Line count succeeds on filename with spaces.",
      },
      check: {
        question: "Why is find -print0 | xargs -0 safer than find | xargs?",
        options: [
          "It runs in parallel across GPUs",
          "NUL bytes cannot appear in filenames, preventing spaces or newlines from splitting paths",
          "It skips permission checks",
          "It compresses output",
        ],
        correctIndex: 1,
        explanation:
          "NUL (\\0) is the only byte not allowed in POSIX filenames, making -print0 / -0 immune to spaces and newlines.",
      },
    },
    {
      slug: "bash-solver-pipeline-capstone",
      title: "Automated Artifact Triage Script Capstone",
      summary:
        "Combine strict mode, argument validation, grep, awk, and sort into a reusable triage helper.",
      minutes: 18,
      objectives: [
        "Build a complete Bash script that validates an input directory and summarizes findings",
        "Ensure clean exit codes and space-safe variable quoting throughout",
      ],
      sections: [
        {
          heading: "Putting the Toolkit Together",
          paragraphs: [
            "A well-crafted Bash helper checks its arguments first, enables strict mode, streams files without loading everything into variables, and formats a deterministic summary.",
          ],
          code: `#!/usr/bin/env bash\nset -euo pipefail\n\ndir="\${1:?Usage: $0 <dir>}"\n[[ -d "$dir" ]] || { echo "Not a directory: $dir" >&2; exit 1; }\nfind "$dir" -maxdepth 1 -type f -print0 | xargs -0 -r wc -l`,
        },
      ],
      lab: {
        title: "Run and Verify the Triage Helper",
        steps: [
          "Save the triage helper to /tmp/triage.sh and mark it executable.",
          "Run /tmp/triage.sh /tmp and verify it summarizes files without failing on spaces.",
        ],
        expectedOutcome: "Deterministic line-count summary on /tmp files.",
      },
      check: {
        question: "What does ${1:?Usage: $0 <dir>} do in Bash?",
        options: [
          "Sets $1 to a literal question mark",
          "Exits with the given error message if $1 is unset or empty",
          "Makes $1 optional with a default",
          "Deletes the directory",
        ],
        correctIndex: 1,
        explanation:
          "${var:?msg} is parameter expansion that aborts with msg on stderr if var is unset or empty.",
      },
    },
  ],
};

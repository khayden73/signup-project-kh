# Test Coverage Report

This report was generated on the command line form by running `pnpm test:coverage`.

_note: it wasn't automaticlally in markdown format, so I had to do a little tweaking_

You'll notice it also lists the css files, but that's just because it scans them to see if test coverage is needed.


| File                                          | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s  |
|-----------------------------------------------|---------|----------|---------|---------|------------------- |
| All files                                     |   79.89 |    56.33 |   96.42 |    89.6 | |
| src                                           |       0 |        0 |       0 |       0 | |
| types.ts                                      |       0 |        0 |       0 |       0 | |
| src/components/SignupSheet                    |   87.23 |       60 |     100 |   96.87 | |
| SignUpSheet.module.css                        |       0 |        0 |       0 |       0 | |
| SignUpSheet.tsx                               |   81.81 |    42.85 |     100 |   94.44 | 29                 |
| SignupSheetContext.ts                         |     100 |      100 |     100 |     100 | |
| SignupSheetReducer.ts                         |     100 |      100 |     100 |     100 | |
| useSignupSheet.ts                             |     100 |      100 |     100 |     100 | |
| src/components/SignupSheet/Header             |       0 |        0 |       0 |       0 | |
| Header.module.css                             |       0 |        0 |       0 |       0 | |
| Header.tsx                                    |       0 |        0 |       0 |       0 | 5-18               |
| src/components/SignupSheet/ParticipantBadge   |   83.33 |     62.5 |     100 |   83.33 | |
| ParticipantBadge.module.css                   |       0 |        0 |       0 |       0 | |
| ParticipantBadge.tsx                          |   83.33 |     62.5 |     100 |   83.33 | 12                 |
| src/components/SignupSheet/Slot               |   92.68 |    64.44 |     100 |     100 | |
| Slot.module.css                               |       0 |        0 |       0 |       0 | |
| Slot.tsx                                      |   88.88 |    57.14 |     100 |     100 | 13                 |
| SlotAction.module.css                         |       0 |        0 |       0 |       0 | |
| SlotAction.tsx                                |   93.75 |    65.78 |     100 |     100 | 24,70-71           |
| src/components/SignupSheet/SlotGroup          |   88.88 |       50 |     100 |     100 | |
| SlotGroup.module.css                          |       0 |        0 |       0 |       0 | |
| SlotGroup.tsx                                 |   88.88 |       50 |     100 |     100 | 11                 |
| src/components/Theme                          |   86.11 |    72.72 |     100 |     100 | |
| ThemeContext.ts                               |     100 |      100 |     100 |     100 | |
| ThemeProvider.tsx                             |   86.36 |       75 |     100 |     100 | 6,14-16            |
| ThemeToggle.tsx                               |   77.77 |     62.5 |     100 |     100 | 6-9                |
| useTheme.ts                                   |     100 |      100 |     100 |     100 | |
| src/components/ui                             |   86.95 |    35.29 |     100 |     100 | |
| Button.module.css                             |       0 |        0 |       0 |       0 | |
| Button.tsx                                    |   86.95 |    35.29 |     100 |     100 | 15-39              |
| src/util                                      |     100 |      100 |     100 |     100 | |
| User.ts                                       |     100 |      100 |     100 |     100 | |
| pluralize.ts                                  |     100 |      100 |     100 |     100 | |
| --------------------------------------------- |---------|----------|---------|---------|-------------------|
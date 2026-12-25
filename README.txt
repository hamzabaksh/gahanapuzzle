Extract all files together. Open index.html in Chrome or VS Code Live Server.
C++ generates each 5x5 pattern, hint and answer score table in deck.js.
JavaScript reads those rules, updates the running total and handles the UI.
No backend or internet needed. This is an offline game, so answers are visible in source.
After editing main.cpp run in PowerShell from this folder:
g++ -std=c++17 main.cpp -o generator.exe
cmd /c "generator.exe > deck.js"
Refresh the browser. Keep the original console project separately.

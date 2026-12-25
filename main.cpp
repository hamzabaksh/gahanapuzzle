#include <iostream>
#include <fstream>
#include <string>
#include <cstdlib>

using namespace std;

// Generate 5x5 patterns

string generatePattern(int type) {

    string pattern = "";

    for (int i = 0; i < 5; i++) {

        for (int j = 0; j < 5; j++) {

            bool active = false;

            switch (type) {

                // Square
                case 1:
                    active = true;
                    break;

                // Triangle
                case 2:
                    active = j <= i;
                    break;

                // Diamond
                case 3:
                    active = abs(i - 2) +
                             abs(j - 2) <= 2;
                    break;

                // Cross
                case 4:
                    active = i == 2 || j == 2;
                    break;

                // Hollow Square
                case 5:
                    active = i == 0 || i == 4 ||
                             j == 0 || j == 4;
                    break;
            }

            if (active) {
                pattern += "o";
            }
            else {
                pattern += ".";
            }
        }
    }

    return pattern;
}


int main() {

    // Create a new JavaScript data file

    ofstream file("puzzles.js");

    if (!file) {

        cout << "Unable to create file!";
        return 1;
    }

    file << "const puzzles = [\n";

    // LEVEL 1-5 : Identify Pattern

    string names[5] = {
        "Square",
        "Triangle",
        "Diamond",
        "Cross",
        "Hollow Square"
    };

    string hints[5] = {
        "All rows and columns are filled.",
        "Each row has one extra dot.",
        "The middle row is the widest.",
        "Two lines meet at the centre.",
        "Only the outer edges are filled."
    };

    for (int i = 0; i < 5; i++) {

        file << "{";

        file << "level:" << i + 1 << ",";

        file << "type:'identify',";

        file << "cells:'"
             << generatePattern(i + 1) << "',";

        file << "answer:'"
             << names[i] << "',";

        file << "hint:'"
             << hints[i] << "'";

        file << "},\n";
    }


    // LEVEL 6-10 : Complete Pattern

    int missing[5] = {12, 16, 14, 7, 9};

    for (int i = 0; i < 5; i++) {

        string pattern = generatePattern(i + 1);

        pattern[missing[i]] = '.';

        file << "{";

        file << "level:" << i + 6 << ",";

        file << "type:'complete',";

        file << "cells:'" << pattern << "',";

        file << "answer:" << missing[i] << ",";

        file << "target:'" << names[i] << "',";

        file << "hint:'" << hints[i] << "'";

        file << "},\n";
    }


    // LEVEL 11-15 : Number Puzzle

    string sequences[5] = {
        "2, 4, 6, 8, ?",
        "5, 10, 15, 20, ?",
        "3, 6, 12, 24, ?",
        "1, 4, 9, 16, ?",
        "1, 1, 2, 3, 5, ?"
    };

    int answers[5] = {
        10, 25, 48, 25, 8
    };

    string numberHints[5] = {
        "Add 2 to the previous number.",
        "Add 5 every time.",
        "Multiply each number by 2.",
        "Think about square numbers.",
        "Add the previous two numbers."
    };

    for (int i = 0; i < 5; i++) {

        file << "{";

        file << "level:" << i + 11 << ",";

        file << "type:'number',";

        file << "sequence:'"
             << sequences[i] << "',";

        file << "answer:" << answers[i] << ",";

        file << "hint:'"
             << numberHints[i] << "'";

        file << "},\n";
    }


    // LEVEL 16-20 : Odd One Out

    int oddPosition[5] = {2, 0, 3, 1, 2};

    for (int i = 0; i < 5; i++) {

        file << "{";

        file << "level:" << i + 16 << ",";

        file << "type:'odd',";

        file << "patterns:[";

        for (int j = 0; j < 4; j++) {

            int type = i + 1;

            if (j == oddPosition[i]) {

                type = (i + 1) % 5 + 1;
            }

            file << "'"
                 << generatePattern(type)
                 << "'";

            if (j < 3) {
                file << ",";
            }
        }

        file << "],";

        file << "answer:"
             << oddPosition[i] << ",";

        file << "hint:'Find the pattern that differs from the other three.'";

        file << "},\n";
    }

    file << "];";

    file.close();

    cout << "============================\n";
    cout << "       GAHANA PUZZLE\n";
    cout << "============================\n";

    cout << "20 Levels Generated!\n";
    cout << "4 Game Modes Ready!\n";
    cout << "puzzles.js created successfully!\n";

    return 0;
}
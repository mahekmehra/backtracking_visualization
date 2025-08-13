#include <iostream>
#include <vector>
#include <string>
#include <chrono>
#include <thread>
#include <cstdlib>

using namespace std;


void clearScreen() {
#ifdef _WIN32
    system("cls");
#else
    system("clear");
#endif
}

// Function to add delay for visualization
void delay(int milliseconds) {
    this_thread::sleep_for(chrono::milliseconds(milliseconds));
}


class RatInMaze {
public:
    void printMaze(const vector<vector<int>>& maze, int r = -1, int c = -1) {
        clearScreen();
        cout << "Rat in Maze Visualization:\n";
        for (int i = 0; i < maze.size(); i++) {
            for (int j = 0; j < maze[i].size(); j++) {
                if (i == r && j == c) {
                    cout << " R "; 
                } else if (maze[i][j] == 1) {
                    cout << " . "; 
                } else if (maze[i][j] == 0) {
                    cout << " # ";
                } else if (maze[i][j] == -1) {
                    cout << " * "; 
                }
            }
            cout << endl;
        }
        cout << endl;
        delay(500); 
    }

    void solve(vector<vector<int>>& maze, vector<string>& res, string temp, int r, int c) {
        int n = maze.size();
        
        if (r < 0 || c < 0 || r >= n || c >= n || maze[r][c] == 0 || maze[r][c] == -1) {
            return;
        }
        
        printMaze(maze, r, c); 
        
        if (r == n - 1 && c == n - 1) {
            res.push_back(temp);
            cout << "Path found: " << temp << endl;
            delay(1000);
            return;
        }
        
        maze[r][c] = -1; 
        
        solve(maze, res, temp + "D", r + 1, c); 
        solve(maze, res, temp + "L", r, c - 1); 
        solve(maze, res, temp + "R", r, c + 1); 
        solve(maze, res, temp + "U", r - 1, c);
        
        maze[r][c] = 1; 
        printMaze(maze); 
        cout << "Backtracking from (" << r << ", " << c << ")\n";
        delay(500);
    }

    vector<string> ratInMaze(vector<vector<int>>& maze) {
        vector<string> res;
        string temp = "";
        if (maze.empty() || maze[0][0] == 0 || maze[maze.size() - 1][maze.size() - 1] == 0) {
            return res;
        }
        solve(maze, res, temp, 0, 0);
        return res;
    }
};


class NQueens {
public:
    void printBoard(const vector<string>& grid, int row = -1, int col = -1) {
        clearScreen();
        cout << "N-Queens Visualization:\n";
        for (int i = 0; i < grid.size(); i++) {
            for (int j = 0; j < grid[i].size(); j++) {
                if (i == row && j == col) {
                    cout << " Q* "; 
                } else if (grid[i][j] == 'Q') {
                    cout << " Q  "; 
                } else {
                    cout << " .  "; 
                }
            }
            cout << endl;
        }
        cout << endl;
        delay(500); 
    }

    bool isSafe(vector<string>& grid, int row, int col, int n) {
        for (int i = 0; i < n; i++) {
            if (grid[row][i] == 'Q') return false;
        }
        for (int i = 0; i < n; i++) {
            if (grid[i][col] == 'Q') return false;
        }
        for (int i = row, j = col; i >= 0 && j >= 0; i--, j--) { 
            if (grid[i][j] == 'Q') return false;
        }
        for (int i = row, j = col; i >= 0 && j < n; i--, j++) { 
            if (grid[i][j] == 'Q') return false;
        }
        return true;
    }

    void solve(vector<string>& grid, vector<vector<string>>& ans, int row, int n) {
        if (row == n) {
            ans.push_back(grid);
            printBoard(grid);
            cout << "Solution found!\n";
            delay(1000);
            return;
        }

        for (int j = 0; j < n; j++) {
            if (isSafe(grid, row, j, n)) {
                grid[row][j] = 'Q';
                printBoard(grid, row, j);
                solve(grid, ans, row + 1, n);
                grid[row][j] = '.'; 
                printBoard(grid); 
                cout << "Backtracking from row " << row << ", col " << j << "\n";
                delay(500);
            }
        }
    }

    vector<vector<string>> solveNQueens(int n) {
        vector<string> grid(n, string(n, '.'));
        vector<vector<string>> ans;
        solve(grid, ans, 0, n);
        return ans;
    }
};


int main() {
    RatInMaze rat;
    NQueens queens;
    int choice, n;

    while (true) {
        clearScreen();
        cout << "Backtracking Visualization Project\n";
        cout << "1. Rat in a Maze\n";
        cout << "2. N-Queens\n";
        cout << "3. Exit\n";
        cout << "Enter your choice: ";
        cin >> choice;

        if (choice == 1) {
            cout << "Enter maze size (n x n): ";
            cin >> n;
            vector<vector<int>> maze(n, vector<int>(n));
            cout << "Enter maze (1 for path, 0 for wall):\n";
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < n; j++) {
                    cin >> maze[i][j];
                }
            }
            cout << "\nSolving Rat in a Maze...\n";
            vector<string> paths = rat.ratInMaze(maze);
            clearScreen();
            cout << "All possible paths:\n";
            if (paths.empty()) {
                cout << "No paths found!\n";
            } else {
                for (const string& path : paths) {
                    cout << path << endl;
                }
            }
            cout << "\nPress Enter to continue...";
            cin.ignore();
            cin.get();
        } else if (choice == 2) {
            cout << "Enter board size (n for N-Queens): ";
            cin >> n;
            cout << "\nSolving N-Queens...\n";
            vector<vector<string>> solutions = queens.solveNQueens(n);
            clearScreen();
            cout << "Total solutions: " << solutions.size() << "\n\n";
            for (int i = 0; i < solutions.size(); i++) {
                cout << "Solution " << i + 1 << ":\n";
                for (const string& row : solutions[i]) {
                    for (char c : row) {
                        cout << (c == 'Q' ? " Q " : " . ");
                    }
                    cout << endl;
                }
                cout << "\nPress Enter to continue...";
                cin.ignore();
                cin.get();
                clearScreen();
            }
            if (solutions.empty()) {
                cout << "No solutions found!\n";
                cout << "\nPress Enter to continue...";
                cin.ignore();
                cin.get();
            }
        } else if (choice == 3) {
            cout << "Exiting...\n";
            break;
        } else {
            cout << "Invalid choice! Press Enter to try again...";
            cin.ignore();
            cin.get();
        }
    }

    return 0;
}
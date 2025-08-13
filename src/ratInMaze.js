import { waitForStep, updateExplanation, showError } from './utils.js';

export async function solveRat(maze, res, temp, r, c, isAuto, gridElement, ratElement) {
    const n = maze.length;
    if (r < 0 || c < 0 || r >= n || c >= n || maze[r][c] === 0 || maze[r][c] === -1) return;

    maze[r][c] = -1;
    moveRat(ratElement, r, c);
    updateMazeUI(maze, gridElement);
    updateExplanation(`Moving to (${r},${c}) with path: ${temp}`);
    await waitForStep(isAuto);

    if (r === n - 1 && c === n - 1) {
        res.push(temp);
        updateExplanation(`Reached end! Path: ${temp}`);
        await waitForStep(isAuto);
        maze[r][c] = 1;
        return;
    }

    await solveRat(maze, res, temp + "D", r + 1, c, isAuto, gridElement, ratElement);
    await solveRat(maze, res, temp + "L", r, c - 1, isAuto, gridElement, ratElement);
    await solveRat(maze, res, temp + "R", r, c + 1, isAuto, gridElement, ratElement);
    await solveRat(maze, res, temp + "U", r - 1, c, isAuto, gridElement, ratElement);

    maze[r][c] = 1;
    updateMazeUI(maze, gridElement);
    updateExplanation(`Backtracking from (${r},${c})`);
    moveRat(ratElement, r, c);
    await waitForStep(isAuto);
}

export function updateMazeUI(maze, gridElement) {
    const cells = gridElement.children;
    for (let i = 0; i < maze.length; i++) {
        for (let j = 0; j < maze[i].length; j++) {
            const idx = i * maze.length + j;
            const cell = cells[idx];
            if (maze[i][j] === 0) cell.className = 'cell wall';
            else if (maze[i][j] === -1) cell.className = 'cell path';
            else cell.className = 'cell open';
        }
    }
}

export function moveRat(ratElement, row, col) {
    const cellSize = window.innerWidth < 768 ? 50 : 80; 
    ratElement.style.top = `${row * cellSize}px`;
    ratElement.style.left = `${col * cellSize}px`;
}

export function generateRandomMaze(n) {
    const maze = Array.from({ length: n }, () => Array(n).fill(0)); 
    function carve(x, y) {
        maze[x][y] = 1; // Open cell
        const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
        directions.sort(() => Math.random() - 0.5); 
        for (const [dx, dy] of directions) {
            const nx = x + dx * 2, ny = y + dy * 2;
            if (nx >= 0 && ny >= 0 && nx < n && ny < n && maze[nx][ny] === 0) {
                maze[x + dx][y + dy] = 1; 
                carve(nx, ny);
            }
        }
    }
    carve(0, 0); 
    maze[0][0] = 1; 
    maze[n-1][n-1] = 1; 
    return maze;
}

export async function runRatInMaze(maze, isAuto) {
    if (maze[0][0] === 0 || maze[maze.length - 1][maze.length - 1] === 0) {
        showError('Start or end cell is blocked!');
        return [];
    }
    const res = [];
    const grid = document.getElementById('maze-grid');
    const rat = document.getElementById('rat');
    await solveRat(maze.map(row => row.slice()), res, "", 0, 0, isAuto, grid, rat);
    return res;
}
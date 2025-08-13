import { waitForStep, updateExplanation, showError } from './utils.js';

export async function solveNQueens(n, isAuto) {
    if (n < 4) {
        showError('N must be at least 4 for N-Queens.');
        return [];
    }
    const solutions = [];
    const board = Array.from({ length: n }, () => Array(n).fill(0));

    async function isSafe(row, col) {
        updateExplanation(`Checking if safe to place queen at row ${row}, col ${col}`);
        for (let i = 0; i < row; i++) {
            if (board[i][col] === 1) return false;
        }
        for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
            if (board[i][j] === 1) return false;
        }
        for (let i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
            if (board[i][j] === 1) return false;
        }
        return true;
    }

    async function updateBoardUI(board) {
        const cells = document.getElementById('board-grid').children;
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                const idx = i * n + j;
                const cell = cells[idx];
                cell.textContent = board[i][j] === 1 ? '♛' : '';
                cell.className = `cell ${(i + j) % 2 === 0 ? 'white' : 'black'}`;
            }
        }
    }

    async function backtrack(row) {
        if (row === n) {
            solutions.push(board.map(r => [...r]));
            updateExplanation(`Found a solution! Total so far: ${solutions.length}`);
            return;
        }
        for (let col = 0; col < n; col++) {
            updateExplanation(`Trying to place queen at row ${row}, col ${col}`);
            if (await isSafe(row, col)) {
                board[row][col] = 1;
                await updateBoardUI(board);
                await waitForStep(isAuto);

                await backtrack(row + 1);

                board[row][col] = 0;
                updateExplanation(`Backtracking from row ${row}, col ${col} - no solution here`);
                await updateBoardUI(board);
                await waitForStep(isAuto);
            }
        }
    }

    await backtrack(0);
    return solutions;
}
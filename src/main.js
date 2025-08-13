import { waitForStep, updateExplanation, showError, triggerNextStep } from './utils.js';
import { runRatInMaze, generateRandomMaze, updateMazeUI } from './ratInMaze.js';
import { solveNQueens } from './nQueens.js';

document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-step-btn');
    const problemSelect = document.getElementById('problem-select');
    const modeSelect = document.getElementById('mode-select');
    const inputSection = document.getElementById('input-section');
    const visualization = document.getElementById('visualization');
    const results = document.getElementById('results');

    problemSelect.addEventListener('change', updateInputSection);
    updateInputSection();

    function updateInputSection() {
        inputSection.innerHTML = '';
        visualization.innerHTML = '';
        results.innerText = '';
        updateExplanation('Waiting to start...');

        if (problemSelect.value === 'rat') {
            startBtn.style.display = 'none'; 
            const label = document.createElement('label');
            label.innerText = 'Maze Size (n):';
            const input = document.createElement('input');
            input.type = 'number';
            input.id = 'maze-n';
            input.min = 2;
            input.value = 4;
            input.className = 'p-2 border rounded';
            inputSection.append(label, input);

            const randomBtn = document.createElement('button');
            randomBtn.innerText = 'Generate Random Maze';
            randomBtn.className = 'bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 ml-2';
            randomBtn.addEventListener('click', () => setupMazeUI(true));
            inputSection.append(randomBtn);

            const mazeBtn = document.createElement('button');
            mazeBtn.innerText = 'Set Custom Maze';
            mazeBtn.className = 'bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 ml-2';
            mazeBtn.addEventListener('click', () => setupMazeUI(false));
            inputSection.append(mazeBtn);
        } else {
            startBtn.style.display = 'inline-block';
            const label = document.createElement('label');
            label.innerText = 'N for Queens:';
            const input = document.createElement('input');
            input.type = 'number';
            input.id = 'queens-n';
            input.min = 4;
            input.value = 4;
            input.className = 'p-2 border rounded';
            inputSection.append(label, input);
        }
    }

    async function setupMazeUI(isRandom) {
        const n = parseInt(document.getElementById('maze-n').value);
        if (n < 2) {
            showError('Maze size must be at least 2.');
            return;
        }
        let maze = isRandom ? generateRandomMaze(n) : Array.from({ length: n }, () => Array(n).fill(1));

        const mazeInput = document.createElement('div');
        mazeInput.id = 'maze-input';
        mazeInput.style.gridTemplateColumns = `repeat(${n}, minmax(50px, 80px))`; 
        mazeInput.className = 'grid gap-1 justify-center mt-4';

        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                const inp = document.createElement('input');
                inp.type = 'number';
                inp.min = 0;
                inp.max = 1;
                inp.value = maze[i][j];
                inp.className = 'w-full h-10 text-center text-lg border rounded';
                if (isRandom) {
                    inp.readOnly = true;
                } else {
                    inp.addEventListener('change', e => {
                        maze[i][j] = parseInt(e.target.value);
                    });
                }
                mazeInput.append(inp);
            }
        }

        inputSection.append(mazeInput);

        const clearBtn = document.createElement('button');
        clearBtn.id = 'clear-maze-btn'; 
        clearBtn.innerText = 'Clear Maze';
        clearBtn.className = 'bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 mt-4 ml-2';
        clearBtn.addEventListener('click', () => {
            const mazeInput = document.getElementById('maze-input');
            const runBtn = document.getElementById('run-maze-btn');
            if (mazeInput) mazeInput.remove(); 
            if (clearBtn) clearBtn.remove(); 
            if (runBtn) runBtn.remove(); 
        });
        inputSection.append(clearBtn);

        const runBtn = document.createElement('button');
        runBtn.id = 'run-maze-btn'; 
        runBtn.innerText = 'Run Rat in a Maze';
        runBtn.className = 'bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mt-4';
        runBtn.addEventListener('click', async () => {
            visualization.innerHTML = '';
            results.innerText = '';

            const cellSize = window.innerWidth < 768 ? 50 : 80;
            const grid = document.createElement('div');
            grid.id = 'maze-grid';
            grid.className = 'maze-grid relative';
            grid.style.gridTemplateColumns = `repeat(${n}, ${cellSize}px)`;

            for (let i = 0; i < n * n; i++) {
                const cell = document.createElement('div');
                cell.className = 'cell open';
                grid.append(cell);
            }

            const rat = document.createElement('div');
            rat.id = 'rat';
            rat.className = 'rat';
            rat.innerText = '🐀';
            grid.append(rat);

            visualization.append(grid);

            const isAuto = modeSelect.value === 'auto';
            nextBtn.style.display = isAuto ? 'none' : 'block';
            const paths = await runRatInMaze(maze, isAuto);
            results.innerText = `All Paths: ${paths.length ? paths.join(', ') : 'No path found'}`;
        });

        inputSection.append(runBtn);
    }

    startBtn.addEventListener('click', async () => {
        if (problemSelect.value === 'rat') return; 

        const isAuto = modeSelect.value === 'auto';
        nextBtn.style.display = isAuto ? 'none' : 'block';
        visualization.innerHTML = '';
        results.innerText = '';

        const n = parseInt(document.getElementById('queens-n').value);
        const cellSize = window.innerWidth < 768 ? 50 : 80;
        const board = document.createElement('div');
        board.id = 'board-grid';
        board.className = 'board-grid';
        board.style.gridTemplateColumns = `repeat(${n}, ${cellSize}px)`;
        for (let i = 0; i < n * n; i++) {
            const cell = document.createElement('div');
            cell.className = `cell ${(Math.floor(i / n) + (i % n)) % 2 === 0 ? 'white' : 'black'}`;
            board.append(cell);
        }
        visualization.append(board);

        const solutions = await solveNQueens(n, isAuto);
        results.innerText += `\nNumber of Solutions: ${solutions.length}`;
        solutions.forEach((sol, idx) => {
            const solDiv = document.createElement('div');
            solDiv.innerText = `Solution ${idx + 1}:\n${sol.map(row => row.join(' ')).join('\n')}`;
            results.append(solDiv);
        });
    });

    nextBtn.addEventListener('click', () => {
        triggerNextStep();
    });
});
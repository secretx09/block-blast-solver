const grid = document.getElementById('grid');
const clearBtn = document.getElementById('clearBtn');

// Create 8x8 grid
for (let i = 0; i < 8 * 8; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.index = i;
    
    cell.addEventListener('click', () => {
        cell.classList.toggle('filled');
    });
    
    grid.appendChild(cell);
}

// Clear button functionality
clearBtn.addEventListener('click', () => {
    const cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.classList.remove('filled');
    });
});
import { IConsoleTracker } from '@jupyterlab/console';
const plugin = {
    id: 'delete-repl',
    autoStart: true,
    requires: [
        IConsoleTracker
    ],
    activate: (app, consoleTracker) => {
        function addDeleteButtons(panel) {
            const console = panel.console;
            let rebuilding = false;
            async function deleteAndRebuild(targetCell) {
                if (rebuilding) {
                    return;
                }
                const confirmed = window.confirm('Cancellare questo blocco causerà il reset del kernel ' +
                    'e la ri-esecuzione del codice. Continuare?');
                if (!confirmed) {
                    return;
                }
                rebuilding = true;
                try {
                    // 1. Save the source code of every entry except the selected one
                    const codeToReplay = Array.from(console.cells)
                        .filter(cell => cell !== targetCell &&
                        cell.model.type === 'code')
                        .map(cell => cell.model.sharedModel.getSource())
                        .filter(code => code.trim().length > 0);
                    // 2. Remove all existing entries from the console
                    console.clear();
                    // 3. Restart the Python kernel
                    await console.sessionContext.restartKernel();
                    // 4. Re-execute all remaining entries in their original order
                    for (const code of codeToReplay) {
                        await console.inject(code);
                    }
                }
                catch (error) {
                    window.console.error('Error while rebuilding the REPL:', error);
                    window.alert('Errore durante la re-inizializzazione del kernel. ' +
                        'Controlla la console per dettagli aggiuntivi.');
                }
                finally {
                    rebuilding = false;
                    updateButtons();
                }
            }
            function updateButtons() {
                for (const cell of console.cells) {
                    // Only add buttons to code cells
                    if (cell.model.type !== 'code') {
                        continue;
                    }
                    // Avoid adding duplicate buttons
                    if (cell.node.querySelector('.repl-delete-button')) {
                        continue;
                    }
                    // Create the button
                    const button = document.createElement('button');
                    button.className = 'repl-delete-button';
                    button.textContent = '×';
                    button.title = 'Cancella blocco di codice';
                    button.setAttribute('aria-label', 'Delete this entry');
                    // Basic styling
                    Object.assign(button.style, {
                        position: 'absolute',
                        top: '5px',
                        right: '8px',
                        zIndex: '100',
                        width: '24px',
                        height: '24px',
                        border: 'none',
                        borderRadius: '4px',
                        background: 'transparent',
                        color: '#888',
                        fontSize: '20px',
                        cursor: 'pointer'
                    });
                    button.addEventListener('mouseenter', () => {
                        button.style.background = '#e74c3c';
                        button.style.color = 'white';
                    });
                    button.addEventListener('mouseleave', () => {
                        button.style.background = 'transparent';
                        button.style.color = '#888';
                    });
                    // Delete the cell when clicked
                    button.addEventListener('click', (event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        void deleteAndRebuild(cell);
                    });
                    // Attach button to the cell
                    cell.node.style.position = 'relative';
                    cell.node.appendChild(button);
                }
            }
            // Add buttons to cells already present
            updateButtons();
            // Detect newly added or removed cells
            console.cells.changed.connect(updateButtons);
        }
        // Handle existing REPL panels
        consoleTracker.forEach(addDeleteButtons);
        // Handle newly created REPL panels
        consoleTracker.widgetAdded.connect((sender, panel) => {
            addDeleteButtons(panel);
        });
    }
};
export default plugin;
//# sourceMappingURL=index.js.map
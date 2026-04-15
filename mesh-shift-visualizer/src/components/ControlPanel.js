export function renderControlPanel(containerId, onStateChange, onRunAction) {
    const container = document.getElementById(containerId);
    container.innerHTML = `
        <div class="control-form panel">
            <h3>Configuration</h3>
            <div class="input-group">
                <label for="p-input">Mesh Nodes (p): Perfect Square (4-64)</label>
                <input type="number" id="p-input" value="16" min="4" max="64" />
            </div>
            <div class="input-group">
                <label for="q-input">Shift Amount (q):</label>
                <input type="number" id="q-input" value="5" min="1" />
            </div>
            <button id="run-btn">Run Animation Step-by-Step</button>
            <button id="reset-btn" style="background: transparent; border: 1px solid var(--accent-pink); color: var(--accent-pink);">Reset</button>
        </div>
    `;

    const pInput = document.getElementById('p-input');
    const qInput = document.getElementById('q-input');
    const runBtn = document.getElementById('run-btn');
    const resetBtn = document.getElementById('reset-btn');

    const handleInput = () => {
        let p = parseInt(pInput.value);
        let q = parseInt(qInput.value);
        
        // Validation visually (basic)
        if (Number.isInteger(Math.sqrt(p)) && p >= 4 && p <= 64 && q >= 1 && q < p) {
            runBtn.disabled = false;
            onStateChange(p, q);
        } else {
            runBtn.disabled = true;
        }
    };

    pInput.addEventListener('input', handleInput);
    qInput.addEventListener('input', handleInput);
    
    runBtn.addEventListener('click', () => {
        const p = parseInt(pInput.value);
        const q = parseInt(qInput.value);
        if(!runBtn.disabled) onRunAction(p, q);
    });

    resetBtn.addEventListener('click', () => {
        const p = parseInt(pInput.value);
        const q = parseInt(qInput.value);
        onStateChange(p, q);
    });
}

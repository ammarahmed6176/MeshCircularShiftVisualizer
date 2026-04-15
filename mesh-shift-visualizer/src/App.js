import { MeshGrid } from './components/MeshGrid.js';
import { renderControlPanel } from './components/ControlPanel.js';
import { renderComplexityPanel } from './components/ComplexityPanel.js';
import { computeStage1State, computeStage2State } from './utils/shiftLogic.js';

let meshGrid;
let currentStateStr = 'INITIAL STATE';

export function initApp() {
    meshGrid = new MeshGrid('mesh-grid-container');
    
    // Initial default render
    handleStateChange(16, 5);
    
    // Bind Controls
    renderControlPanel('control-panel-container', handleStateChange, runAnimation);
}

function handleStateChange(p, q) {
    // Reset state visually
    meshGrid.initGrid(p);
    renderComplexityPanel('complexity-panel-container', p, q);
    
    const stateLabel = document.getElementById('current-state-label');
    stateLabel.innerText = "INITIAL STATE";
    
    // Enable run button if it was disabled mid-animation
    const runBtn = document.getElementById('run-btn');
    if (runBtn) runBtn.disabled = false;
}

async function runAnimation(p, q) {
    const runBtn = document.getElementById('run-btn');
    runBtn.disabled = true;

    const stateLabel = document.getElementById('current-state-label');
    
    // Initial nodes positions [0, 1, 2, ..., p-1]
    const initialPositions = Array.from({length: p}, (_, i) => i);
    
    // Compute target coordinates mapped by Data index
    // computeStage1State returns an array mapping Display Position -> Data Element Index.
    // However, our UI needs Data Element Index -> Display Position to update the .left/.top styles.
    
    const stage1Arr = computeStage1State(initialPositions, p, q);
    const stage2Arr = computeStage2State(stage1Arr, p, q);
    
    // Helper to invert mappings
    const invertMap = (arr) => {
       const inv = new Array(p);
       for(let pos = 0; pos < p; pos++) {
           const dataIndex = arr[pos];
           inv[dataIndex] = pos;
       }
       return inv;
    };

    const stage1Positions = invertMap(stage1Arr);
    const stage2Positions = invertMap(stage2Arr);

    // Sleep helper
    const sleep = (ms) => new Promise(r => setTimeout(r, ms));

    // Wait a brief moment before starting
    await sleep(500);

    // STAGE 1
    stateLabel.innerText = "STAGE 1: ROW SHIFT";
    meshGrid.updateState(stage1Positions);
    
    await sleep(2000);

    // STAGE 2
    stateLabel.innerText = "STAGE 2: COLUMN SHIFT (FINAL STATE)";
    meshGrid.updateState(stage2Positions);
    
    runBtn.disabled = false;
}

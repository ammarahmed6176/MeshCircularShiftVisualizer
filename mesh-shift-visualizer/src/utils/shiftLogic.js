// Pure shift algorithm for circular q-shift on a 2D mesh topology

export function calculateRingSteps(p, q) {
    return Math.min(q, p - q);
}

export function calculateMeshSteps(p, q) {
    const sqrtP = Math.sqrt(p);
    return (q % sqrtP) + Math.floor(q / sqrtP);
}

// Applies Stage 1 row shift to the entire mesh state
export function computeStage1State(dataState, p, q) {
    const sqrtP = Math.sqrt(p);
    const newState = new Array(p).fill(null);
    const rowShiftAmount = q % sqrtP;
    
    for (let i = 0; i < p; i++) {
        const row = Math.floor(i / sqrtP);
        const col = i % sqrtP;
        const newCol = (col + rowShiftAmount) % sqrtP;
        const targetIndex = row * sqrtP + newCol;
        newState[targetIndex] = dataState[i];
    }
    return newState;
}

// Applies Stage 2 col shift to the entire mesh state
export function computeStage2State(dataState, p, q) {
    const sqrtP = Math.sqrt(p);
    const newState = new Array(p).fill(null);
    const colShiftAmount = Math.floor(q / sqrtP);
    
    for (let i = 0; i < p; i++) {
        const row = Math.floor(i / sqrtP);
        const col = i % sqrtP;
        const newRow = (row + colShiftAmount) % sqrtP;
        const targetIndex = newRow * sqrtP + col;
        newState[targetIndex] = dataState[i];
    }
    return newState;
}

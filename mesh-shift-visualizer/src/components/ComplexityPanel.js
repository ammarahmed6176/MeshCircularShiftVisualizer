import { calculateRingSteps, calculateMeshSteps } from '../utils/shiftLogic.js';

export function renderComplexityPanel(containerId, p, q) {
    const container = document.getElementById(containerId);
    
    // Safety check for initialization parameters
    if(p < 4 || isNaN(p) || isNaN(q)) return;

    const ringSteps = calculateRingSteps(p, q);
    const meshSteps = calculateMeshSteps(p, q);
    
    const sqrtP = Math.sqrt(p);
    const rowShift = q % sqrtP;
    const colShift = Math.floor(q / sqrtP);

    // Calc widths relative to max
    const maxSteps = Math.max(ringSteps, meshSteps, 1);
    const ringWidth = (ringSteps / maxSteps) * 100;
    const meshWidth = (meshSteps / maxSteps) * 100;

    container.innerHTML = `
        <div class="complexity-panel panel">
            <h3>Complexity Analysis</h3>
            
            <div class="stat-row" style="margin-top:1rem;">
                <span>Mesh Size (p)</span>
                <span class="stat-value">${p} Nodes (${sqrtP}x${sqrtP})</span>
            </div>
            
            <div class="stat-row">
                <span>Row Shift Amount</span>
                <span class="stat-value">${rowShift} (q mod &radic;p)</span>
            </div>
            
            <div class="stat-row">
                <span>Col Shift Amount</span>
                <span class="stat-value">${colShift} (&lfloor;q / &radic;p&rfloor;)</span>
            </div>

            <div class="stat-row" style="margin-top:1rem; border:none;">
                <span>Ring Steps vs Mesh Steps</span>
            </div>
            
            <div style="font-size: 0.9em; margin-bottom: 0.5rem">
                Ring = min(${q}, ${p}-${q}) = <strong>${ringSteps}</strong><br/>
                Mesh = ${rowShift} + ${colShift} = <strong>${meshSteps}</strong>
            </div>

            <div class="bar-chart">
                <div class="bar bar-ring" style="width: ${ringWidth}%">Ring (${ringSteps})</div>
            </div>
            <div class="bar-chart" style="margin-top: 0.5rem">
                <div class="bar bar-mesh" style="width: ${meshWidth}%">Mesh (${meshSteps})</div>
            </div>
        </div>
    `;
}

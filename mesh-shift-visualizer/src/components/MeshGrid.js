export class MeshGrid {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.nodes = [];
        this.nodeElements = [];
        this.size = 0;
        this.nodeSize = 60; // pixels
        this.gap = 10;
    }

    initGrid(p) {
        this.size = p;
        const sqrtP = Math.sqrt(p);
        const dimension = sqrtP * this.nodeSize + (sqrtP + 1) * this.gap;
        
        this.container.innerHTML = '';
        this.container.style.width = `${dimension}px`;
        this.container.style.height = `${dimension}px`;
        
        this.nodes = new Array(p).fill(0).map((_, i) => i); // Initial data is index
        this.nodeElements = [];

        for (let i = 0; i < p; i++) {
            const row = Math.floor(i / sqrtP);
            const col = i % sqrtP;
            
            // Render the empty slot background (dashed)
            const slot = document.createElement('div');
            slot.className = 'mesh-slot';
            slot.style.width = `${this.nodeSize}px`;
            slot.style.height = `${this.nodeSize}px`;
            slot.style.left = `${this.gap + col * (this.nodeSize + this.gap)}px`;
            slot.style.top = `${this.gap + row * (this.nodeSize + this.gap)}px`;
            slot.innerText = `N${i}`; // Node index
            this.container.appendChild(slot);
            
            // Render the moving data element
            const dataEl = document.createElement('div');
            dataEl.className = 'mesh-node';
            dataEl.style.width = `${this.nodeSize}px`;
            dataEl.style.height = `${this.nodeSize}px`;
            dataEl.innerText = `D${i}`; // Data val
            
            // Position it
            this.setLayoutPosition(dataEl, i, sqrtP);
            
            this.container.appendChild(dataEl);
            this.nodeElements.push(dataEl);
        }
    }

    setLayoutPosition(el, index, sqrtP) {
        const row = Math.floor(index / sqrtP);
        const col = index % sqrtP;
        el.style.left = `${this.gap + col * (this.nodeSize + this.gap)}px`;
        el.style.top = `${this.gap + row * (this.nodeSize + this.gap)}px`;
    }

    // Pass in the array mapping data element index -> new mesh index position
    updateState(newStatePositions) {
        const sqrtP = Math.sqrt(this.size);
        for (let i = 0; i < this.size; i++) {
            const targetPos = newStatePositions[i];
            const el = this.nodeElements[i];
            this.setLayoutPosition(el, targetPos, sqrtP);
        }
    }
}

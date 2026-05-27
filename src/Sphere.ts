import * as THREE from 'three';
import type { MeshPhysicalMaterialParameters } from 'three';

class Sphere extends THREE.Mesh {
    constructor(
        matObj: MeshPhysicalMaterialParameters,
        radius: number = 1,
        widthSegments: number = 32,
        heightSegments: number = 16,
    ) {
        const geometry = new THREE.SphereGeometry(radius, widthSegments, heightSegments);
        const material = new THREE.MeshPhysicalMaterial(matObj);
        super(geometry, material);
    }

    updatePosition(p: number, q: number, phaseOffset: number = 0, tubeOffset: number = 0): void {
        const t = performance.now() * 0.001 + phaseOffset;
        const radius = 10;
        const tube = 3 + tubeOffset;
        const phi = t * 0.5;
        const x = (radius + tube * Math.cos(q * phi)) * Math.cos(p * phi);
        const y = (radius + tube * Math.cos(q * phi)) * Math.sin(p * phi);
        const z = tube * Math.sin(q * phi);
        this.position.set(x, y, z);
    }
}

export default Sphere;

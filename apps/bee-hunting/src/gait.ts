import * as THREE from 'three';

// Pig, Sheep, Llama and Pug ship with only Idle and Jump, so their walk and run are posed here on top of Idle.
const LEGS = ['BackL', 'FrontL', 'BackR', 'FrontR'];
const WALK = [0, 0.25, 0.5, 0.75]; // four-beat walk: one hoof at a time
const RUN = [0, 0.5, 0.1, 0.6];    // gallop: hind pair pushes, then the front pair reaches

/** softFront: swing the front legs less and fold them at the knee, instead of lifting them stiff from the shoulder (Sheep). */
export function makeGait(model: THREE.Object3D, softFront = false) {
  const find = (n: string) => model.getObjectByName(n);
  const legs = LEGS.map((id) => {
    const end = id.slice(0, -1), side = id.slice(-1);
    // GLTFLoader drops the dot from "BackLeg.L"; the feet hang off the root, not the leg, so both must turn
    return [find(`${end}Leg${side}`), find(`${end}Foot${side}`), softFront && end === 'Front' ? find(`FrontLowLeg${side}`) : undefined];
  });
  const saved: [THREE.Object3D, THREE.Vector3, THREE.Quaternion][] = [];
  const pivot = new THREE.Vector3(), p = new THREE.Vector3(), axis = new THREE.Vector3();
  const q = new THREE.Quaternion(), turn = new THREE.Quaternion(), parent = new THREE.Quaternion();
  let phase = 0;
  return {
    /** call before mixer.update: the mixer does not rewrite values that stay constant */
    restore() { saved.splice(0).reverse().forEach(([o, pos, quat]) => { o.position.copy(pos); o.quaternion.copy(quat); }); },
    step(dt: number, run: boolean) {
      phase = (phase + dt * (run ? 2.3 : 1.5)) % 1;
      model.updateWorldMatrix(true, true);
      axis.set(1, 0, 0).applyQuaternion(model.getWorldQuaternion(q));
      // turn bones (and move them) around a joint, about the animal's side-to-side axis
      const swing = (bones: THREE.Object3D[], joint: THREE.Object3D, angle: number, lift: number) => {
        turn.setFromAxisAngle(axis, angle);
        joint.getWorldPosition(pivot);
        for (const o of bones) {
          saved.push([o, o.position.clone(), o.quaternion.clone()]);
          o.getWorldPosition(p).sub(pivot).applyQuaternion(turn).add(pivot).y += lift;
          o.parent!.getWorldQuaternion(parent);
          o.quaternion.premultiply(parent).premultiply(turn).premultiply(parent.invert());
          o.position.copy(o.parent!.worldToLocal(p));
          o.updateMatrixWorld(true);
        }
      };
      legs.forEach(([leg, foot, knee], i) => {
        if (!leg || !foot) return;
        const a = Math.PI * 2 * (phase + (run ? RUN : WALK)[i]);
        const ahead = Math.max(0, -Math.cos(a)); // above 0 only while the leg swings forward
        swing([leg, foot], leg, Math.sin(a) * (run ? 0.55 : 0.3) * (knee ? 0.6 : 1), knee ? 0 : ahead * (run ? 0.16 : 0.08));
        if (knee) swing([knee, foot], knee, ahead * (run ? 0.9 : 0.6), 0); // hoof tucks back
      });
    },
  };
}

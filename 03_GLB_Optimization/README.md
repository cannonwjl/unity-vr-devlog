# Unity VR Devlog 03 | Optimizing a GLB for Mobile WebAR, from 59.34 MB to 4.29 MB

The first place I looked after simplifying Kuzuha Fort was the entrance. On a phone, the visitor sees the whole fort perched on a printed card. If the path through the earthworks disappears at that scale, the layout becomes much harder to read.

For this entry I took the model into a browser, using Three.js for rendering and MindAR for image tracking. I reduced the GLB by **92.8%** and the triangle count by **88.0%**, keeping all three embedded textures. The most useful check was to put the two versions under the same camera and follow the path from the gate.

![Aerial view of the mobile model of Kuzuha Fort](images/fig-01.jpg)

*Figure 1. Start at the entrance near the bottom of the image. The path bends between the earthworks, with the river running along the left side of the fort.*

[Reproduce the experiment](#reproduce-the-experiment) · [Load the GLB](#load-the-glb-in-threejs) · [Compare the models](#compare-the-models) · [Building gallery](GALLERY.md)

## What changed

| Asset | Bytes | Size | Triangles | Images | Meshopt |
|---|---:|---:|---:|---:|---|
| Original Tripo export | 59,336,784 | 59.34 MB | 1,969,045 | 3 | No |
| Mobile asset used in the project | 4,287,584 | 4.29 MB | 236,283 | 3 | Yes |
| Fresh run with the command below | 4,052,572 | 4.05 MB | 236,277 | 3 | Yes |

Figures 1–4 show the project asset. I didn't save the full command from the original optimization, so I ran the same input through a pinned version of gltfpack. That run produced a file with six fewer triangles and 235,012 fewer bytes. The counts alone don't tell me which settings account for the difference. Throughout this entry, 1 MB equals 1,000,000 bytes.

## Reproduce the experiment

You'll need Node.js 18 or later, npm, and a GLB 2.0 model. The model files are excluded from this repository. Open a terminal in `03_GLB_Optimization`, put a copy of your model there as `original.glb`, and choose an unused filename for the output. The first run of npx downloads gltfpack.

```bash
node scripts/stats.mjs original.glb
npx --yes gltfpack@0.24.0 -i original.glb -o mobile.glb -si 0.12 -cc -v
node scripts/stats.mjs original.glb mobile.glb
```

| Option | Purpose |
|---|---|
| `-i` and `-o` | Keep the source and mobile files separate. |
| `-si 0.12` | Aim to retain 12% of the triangles. The mesh determines how close the result gets. |
| `-cc` | Apply the higher compression setting for Meshopt mesh data. |
| `-v` | Report geometry counts and the space used by image and mesh data. |

The [statistics script](scripts/stats.mjs) reads GLB metadata without installing any dependencies. For each triangle primitive, it divides the index count by three, using the position count for unindexed geometry. It counts a shared mesh once, even if several nodes reference it. The script rejects primitive modes other than `TRIANGLES`.

The `images` column counts image entries. The `meshopt` flag checks whether the file declares `EXT_meshopt_compression`. I still load the file in a viewer to check that the decoder can read the geometry and that the materials render correctly.

![Wireframe detail of the optimized fort with 236,283 triangles](images/fig-02.jpg)

*Figure 2. The count covers the whole fort. The wireframe shows a close-up of the entrance and the surrounding earthworks.*

### Why I started at 12%

For a first pass, I wanted to try between 150,000 and 300,000 triangles. Twelve percent of the original 1,969,045 triangles put me near the middle of that range. I chose that starting point for the scale of the fort on the card. A prop that visitors can inspect up close needs its own visual check.

I had also planned to convert the textures to WebP. The conversion failed with a color space error on Windows, so I kept the three original textures and measured the result after simplifying and compressing the mesh. At 4.29 MB, the model was already below my initial size target.

![File sizes in bytes, MB and MiB for both versions of the fort](images/fig-03.jpg)

*Figure 3. The mobile GLB saves about 55.05 MB per uncached download. Measuring GPU memory, frame rate and startup time requires separate tests.*

## Load the GLB in Three.js

This example assumes a Vite project with Three.js, lighting and a render loop already in place. I used `three@0.170.0` for the comparison renders. Copy the optimized model to `public/models/mobile.glb` and register the Meshopt decoder before loading it.

```js
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)

export async function attachFort(parent, onCard = false) {
  const url = import.meta.env.BASE_URL + 'models/mobile.glb'
  const { scene } = await loader.loadAsync(url)
  const box = new THREE.Box3().setFromObject(scene)
  const center = box.getCenter(new THREE.Vector3())
  const size = box.getSize(new THREE.Vector3())
  const span = Math.max(size.x, size.z)
  if (!Number.isFinite(span) || span <= 0) throw new Error('Invalid horizontal model bounds')

  // Scale the wrapper to preserve the relative transforms of the child nodes.
  scene.position.sub(new THREE.Vector3(center.x, box.min.y, center.z))
  const group = new THREE.Group()
  group.add(scene)
  group.scale.setScalar(0.9 / span)
  if (onCard) group.rotation.x = Math.PI / 2
  parent.add(group)
  return group
}
```

In a standalone viewer, call `await attachFort(scene)`. In MindAR, use `await attachFort(anchor.group, true)` with the existing anchor. If you compiled the cards in order from 01 through 06, the sixth card has index 5. Attach the model once during initialization so that detecting the card again doesn't add a duplicate.

The example assumes a Y-up model and a card in the local XY plane. If the buildings lie sideways, check the exported up axis. If the model floats, look for stray geometry below the intended ground level. Even a small object there can change the bottom of the bounding box.

## Compare the models

![Original and mobile versions of the entrance shown side by side](images/fig-04.jpg)

*Figure 4. Original on the left, mobile on the right. Both renders use the same camera, lighting and framing.*

From the lower left, follow the entrance road to the first bend, then trace the corner of the embankment on the right. Both shapes remain easy to follow in the mobile version at this scale. For closer views, I also check roof edges, abrupt changes along the shoreline and stretched textures.

One detail made the AR test tricky. The app can display a procedural fallback if a GLB fails to load. Seeing a fort on the card tells me the scene is visible, but I still need to identify which model I'm looking at.

- [ ] Check the requested filename and response in the network panel.
- [ ] Confirm that the loader resolved successfully and that the fallback never ran.
- [ ] Move card 06 out of view and bring it back. Check tracking and look for duplicate models.
- [ ] Measure cold startup time and frame rate on the same phone and network for each version.

The file counts and browser renders are available here. I haven't collected comparable phone measurements for frame rate, peak memory or temperature yet.

## Does the same setting work for buildings?

| Asset | Original → mobile | Triangles before → after |
|---|---:|---:|
| Gatehouse | 71.33 → 16.07 MB | 1,939,825 → 232,777 |
| Japanese longhouse | 60.62 → 8.00 MB | 1,819,248 → 218,260 |
| Wooden gate | 69.20 → 13.42 MB | 1,866,740 → 224,007 |

The gatehouse and longhouse ended up with similar triangle counts, yet the gatehouse file was twice as large. The verbose gltfpack report explained why. The gatehouse images alone occupied 14.62 MB. To get that asset under 10 MB, I'd have to change the textures even if I could remove every triangle.

[View the three building comparisons in Figures 5–7 →](GALLERY.md)

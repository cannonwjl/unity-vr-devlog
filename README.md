# Unity VR Devlog 01 | From a Cat Boat Illustration to a 3D Model

The first prop in this devlog is a cat in a wooden boat, sitting on a curl of blue water. When I generated the model from an illustration, Tripo gave the wave a shape of its own. That works beautifully as a base for a display piece. For a boat that needs to sail across a lake in Unity, I would want the hull and water to move independently. That small detail shaped how I reviewed the other models in this project.

![Tripo Studio showing the cat boat illustration on the left and its textured 3D model in the center](images/01-cat-boat.jpg)

*Figure 1. Compare the blue wave under the hull and the lantern beside the cat. The lantern keeps its shape, but recreating its warm glow on the deck is a lighting task for the Unity scene.*

This is the first entry in my series on building a VR game with Unity and Meta Quest. Here I use three examples from my project to walk through image-to-3D generation, show what to inspect in the viewer, and explain which exported files I keep. This repository package contains the illustrated devlog. The measurements below describe the original model exports.

## Generate a first model in Tripo Studio

1. Open [Tripo Studio](https://www.tripo3d.ai/) and choose image-to-3D generation. For a first attempt, pick an image with one clearly outlined subject. In the cat boat illustration, you can see the bow, the stern, and where the hull meets the wave.
2. Upload the image. Choose **Best Quality (HD Model)** to explore fine detail or **Clean Topology (Smart Mesh)** to explore a more regular mesh. To compare the two, keep the reference image the same.
3. Select **Generate**, then rotate the result until you see the side hidden in the illustration. I start with the stern because the original view gives little information about its shape. If that shape matters to the scene, supply a matching rear or side view through the multi-view workflow.
4. Zoom out to the distance at which a player will see the object. Then zoom in on its thinnest details. These two views answer different questions: can the player recognize the object, and does it hold up when they approach it?
5. Export the version you want to keep. For these examples I saved a GLB for inspection and an FBX with separate textures for material work.

[Tripo image-to-3D guide](https://www.tripo3d.ai/product-doc/studio/model-generation/image-to-3d) · [Export formats](https://www.tripo3d.ai/product-doc/studio/export-and-integration/export-dcc)

## Inspect the result from the player's viewpoint

### Fortress island: terrain at two heights

![Fortress island reference image next to a low-angle model preview](images/02-fortress.jpg)

*Figure 2. The low viewing angle compresses the island into a narrow silhouette.*

For this asset, I would first orbit upward until the camera roughly matches the reference. From there I can compare the shoreline and the placement of the raised ground. Then I would lower the camera to a walking player's eye level. A ridge that reads clearly from above can disappear behind the terrain in front of it.

### Historical cannon: check the gaps between spokes

![Historical cannon reference and textured 3D preview with wooden spoked wheels](images/03-cannon.jpg)

*Figure 3. The two wooden wheels give this historical exhibit its silhouette. The openings between their spokes are a useful close-up detail.*

The reference shows daylight between adjacent spokes. To inspect the generated geometry, zoom in on one wheel and orbit slightly past it. Watch whether the background stays visible through the openings as the angle changes. This is the view a visitor gets when walking around the exhibit in VR.

## Which files should I keep?

| Goal | Files I keep | First check |
| --- | --- | --- |
| Preview an asset or send it to a teammate | GLB | Open it in Blender or a glTF viewer and inspect it from several angles. The three GLBs in this project have embedded images. |
| Configure materials in Unity | FBX and its matching `.fbm` folder | Extract both together. Check the base color first, followed by surface detail and reflections. |
| Archive the original generation | GLB and the original FBX ZIP | Give both exports the same descriptive asset name so they are easy to match later. |

Each FBX archive in this batch contains five JPG textures. **basecolor** supplies the surface colors, **normal** adds the appearance of small surface details, **roughness** affects the sharpness of reflections, and **metallic** controls the metallic response. The fifth image is named **rm**. Check its channel layout against the target shader before assigning it.

## What the exports tell us about Quest preparation

| Original GLB | Triangles |
| --- | ---: |
| Cat boat | 1,974,634 |
| Fortress island | 1,969,045 |
| Historical cannon | 1,952,070 |

The cat boat alone has nearly two million triangles. My next step is to keep the original, simplify a working copy, and compare both at the same scale and camera distance. For the boat, I would check the cat's ears, bow, and wave silhouette first. The lantern and railings matter more at arm's length. Frame time on Quest still needs to be measured with the asset in the actual scene.

The next entry will cover setting up Unity and bringing a model into a scene to check its scale, orientation, and materials. Later entries will cover 3D Gaussian Splatting (3DGS), Quest setup, and on-device testing.

## link
You can [download the 3D models featured in this devlog from CSDN](https://download.csdn.net/download/qq_22146161/93983117).

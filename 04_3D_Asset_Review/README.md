# Unity VR Devlog 04 | Why One Clump of Grass Has 140 Times as Many Triangles as a Building

I expected the roof of the storehouse to be the most expensive part of this scene. Then I checked the four Tripo exports. The entire building contained 12,771 triangles. A single clump of grass contained **1,785,068**.

In [Devlog 03](../03_GLB_Optimization/), I tried keeping 12% of the triangles in a model of Kuzuha Fort. Before applying the same setting to these four assets, I wanted to know how much of each file came from the mesh and how much came from images. The answer changed where I'd start with each model.

| Storehouse | Grass clump |
|---|---|
| ![White storehouse with a dark roof and latticework](images/01.jpg) | ![Grass blades and seed heads growing from a soil patch](images/03.jpg) |
| 12,771 triangles · 4.06 MB | 1,785,068 triangles · 59.21 MB |

*Figure 1. I framed each asset independently in Three.js so the details are visible. The two views do not share a physical scale.*

## What the files contain

I read the mesh accessors and embedded image sizes directly from the original GLBs. One MB here equals 1,000,000 bytes.

| Model | File size | Triangles | Meshes | Images | Embedded images | Share of file |
|---|---:|---:|---:|---:|---:|---:|
| Traditional building | 4.06 MB | 12,771 | 15 | 30 | 3.38 MB | 83.2% |
| Farmland | 62.66 MB | 1,995,252 | 25 | 25 | 4.85 MB | 7.7% |
| Grass clump | 59.21 MB | 1,785,068 | 62 | 62 | 6.30 MB | 10.6% |
| Calligraphy scroll | 3.71 MB | 12,984 | 15 | 30 | 3.10 MB | 83.6% |

The building and scroll each have more image entries than the farmland. Yet their combined file size is under 8 MB. Counting images tells me little about the download until I check their encoded sizes.

The farmland and grass together account for **3,780,320 of the 3,806,075 triangles** in these four files. That's 99.3% of the total before placing a single extra plant. For a first geometry pass, I'd focus on those two assets.

## What I would change first

### Grass — check the silhouette at the intended distance

The grass in Figure 1 has long blades that bend away from the center, with seed heads rising above them. Those thin shapes are the first things I'd inspect after simplification. A close-up of the plant beside a path and a patch across a field call for different tests.

I'd keep one detailed clump as a reference, make a simpler mesh for the middle distance, and try crossed planes with cutout textures farther away. In a headset, I'd walk past the plants and look for disappearing blades or sudden changes between levels of detail. I'd also measure GPU time because overlapping cutout planes can still be costly to draw.

### Farmland — preserve the boundaries between plots

![A patch of farmland divided into four plots by raised borders](images/02.jpg)

*Figure 2. The raised cross in the center divides the field into four plots. This is the feature I would check first after reducing the mesh.*

At nearly two million triangles, the farmland has the highest count in this set. From above, the raised borders explain the layout. At ground level, their height matters too. I'd compare the original and a simplified version from both angles before deciding which small surface details could move into a normal map.

For a Unity scene, I'd also test a separate, simple collision surface. A player walking across the field needs a stable path over the ridges.

### Storehouse — inspect the texture set before reducing the mesh

The building already has the lowest triangle count. Its embedded images alone occupy 3.38 MB of a 4.06 MB file. Even removing every other byte would leave 3.38 MB. If the download budget were 3 MB, I'd have to change the images.

I'd start by checking which materials use the 30 images and whether any maps repeat. For each candidate texture size, I'd compare the diagonal lattice near the ground and the boundary between the door and the white wall in Figure 1.

### Scroll — keep the brushwork legible

![Hanging calligraphy scroll with dark brush strokes and a red seal](images/04.jpg)

*Figure 3. The thin strokes and red seal provide two useful reference points when comparing texture resolutions.*

The scroll and storehouse have similar file sizes and triangle counts. The way a visitor sees them is different. A visitor may lean in to read the scroll. I'd check the ink edges and seal at reading distance before reducing the texture resolution. The folds along the paper catch light, so I'd also rotate the scroll to see which folds need to remain in the mesh.

## Check your own GLB files

The [inspection script](scripts/inspect.mjs) uses Node.js built-in modules. I ran it on the four original files listed above. You can use your own GLB 2.0 files with Node.js 18 or later.

1. Open a terminal in `04_3D_Asset_Review`.
2. Put your GLBs in a local folder called `models`, or substitute a path to an existing folder.
3. Run the following command.

```bash
node scripts/inspect.mjs "./models"
```

The script reads files directly inside the selected folder and prints a table. It leaves the models unchanged. It counts each mesh definition once, using indices when available and vertex counts otherwise. It supports triangle lists and stops on other primitive modes.

The image total counts each embedded image buffer view once. External images and data URIs are excluded. The remaining bytes can include geometry, metadata, padding and other data. The table describes file contents. Frame time, draw calls and GPU memory still need to be measured on the target device.

## Next test

I'd build a small comparison scene with one storehouse, a scroll near the door and a path leading across the field. I'd vary the number of grass clumps while keeping the camera route and lighting fixed. That would let me compare the cost of one highly detailed plant with the cost of repeating it throughout the scene.

The four previews are renders of the original models. This entry includes the renders and inspection script. The source models and a Unity project are not bundled with the article.


# Unity VR Devlog 02 | Getting Started with Unity and Historical 3D Assets

## Introduction

Welcome back to my Unity VR development journal!

In the previous chapter, I introduced Tripo AI and explored how ordinary 2D images can be transformed into 3D models using artificial intelligence.

But what can we actually do with these models?

We can build virtual environments, develop interactive games, and even step inside our own creations using virtual reality devices.

In this chapter, I would like to introduce Unity, one of the development tools I have been using for my university coursework, VR game development, and 3D visualization experiments.

This chapter focuses on getting started rather than advanced programming.

**Previous Chapter:** [Devlog 01 — From an Illustration to a 3D Model](../README.md)

**Chinese Article:** [Read the full article on CSDN](https://blog.csdn.net/qq_22146161/article/details/171993682)

---

## 1. What Is Unity?

Unity is a real-time development engine that allows developers to create interactive digital environments.

If 3D models are the building materials, Unity is the workspace where we assemble them into a virtual world.

Unity can be used for:

- 2D and 3D game development
- Virtual reality (VR)
- Augmented reality (AR)
- Industrial simulation
- Digital twins
- Interactive visualization
- Robotics simulation

My current interests include VR game development, virtual scene construction, and experiments involving 3D Gaussian Splatting.



<img width="3820" height="2077" alt="0739eb3ed8cf4babbf749f73ded1f763" src="https://github.com/user-attachments/assets/f8e82022-0c80-4e0d-84b5-d052909d2b1c" />


## 2. Unity Inputs and Outputs

| Input | Processing | Output |
|---|---|---|
| 3D models | Scene construction | 3D environments |
| Images and textures | Materials and rendering | Visual effects |
| C# scripts | Application logic | Interactive systems |
| Audio and video | Multimedia processing | Immersive experiences |
| VR tracking data | Spatial interaction | VR applications |

A typical development workflow is:

```text
Concept Design
      ↓
AI-Generated 3D Assets
      ↓
Unity Scene Construction
      ↓
Lighting, Materials and Interaction
      ↓
Game or VR Application
```

## 3. Downloading Unity

Official website:

https://unity.com/

Download Unity Hub:

https://unity.com/download

Unity Hub is the starting point for managing a Unity development environment.

<img width="3788" height="1915" alt="68ee9aa697d0434ea40a4a9c488d2e14" src="https://github.com/user-attachments/assets/662076cd-3dde-4beb-946a-9ee95eb9b2be" />


### 3.1 Unity Hub vs. Unity Editor

| Software | Purpose |
|---|---|
| Unity Hub | Manages accounts, licenses, projects and editor installations |
| Unity Editor | Provides the actual development environment |

Unity Hub allows multiple editor versions to coexist on the same computer.

<!-- Insert Unity Hub screenshot here -->
<img width="1929" height="1600" alt="bf2ca7c6e51e40f5af5afffe39c28128" src="https://github.com/user-attachments/assets/f261d024-8c26-4a98-b830-e25c2454a945" />


### 3.2 Account Registration

After installing Unity Hub:

1. Create or sign in to a Unity account.
2. Activate an appropriate Unity license.
3. Install a supported Unity Editor version.
4. Create your first project.

Unity Personal is available to eligible individual developers and learners, subject to Unity's licensing requirements.
<img width="3745" height="1923" alt="3e687a195a84468abd389e7c8939d09d" src="https://github.com/user-attachments/assets/9d866e30-519b-41df-a898-dabb9ccfe754" />


## 4. Choosing a Unity Version

Different projects may require different Unity versions.

| Version | Typical Use |
|---|---|
| Unity 2021 LTS | Legacy projects |
| Unity 2022 LTS | Existing projects and older plugins |
| Unity 6.0 LTS | Unity 6 development |
| Unity 6.3 LTS | Long-term project maintenance |
| Alpha / Beta | Experimental features and testing |

For beginners, I recommend selecting a supported stable release that is compatible with the required development packages.

Avoid upgrading an existing project without checking plugin compatibility and creating a backup.

### 4.1 My Installed Unity Versions

My workstation currently has six Unity Editor versions installed.

| Editor Version | Platform Support Shown in Unity Hub |
|---|---|
| 6000.6.2f1 | Windows |
| 6000.2.5f1 | Android, iOS, Web, Windows |
| 2022.3.62f3 | Windows |
| 2022.3.7f1 | Android, Windows |
| 2021.3.26f1 | Android, Web, Windows |
| 2019.4.29f1 | Android, Windows |

My current VR game project uses Unity 6000.6.2f1.

The older 6000.2.5f1 installation displays a security warning in Unity Hub and is not recommended for new projects.

<!-- Insert installed Unity versions screenshot here -->
<img width="1929" height="1086" alt="6283aee2e169490ab27093169ddd942a" src="https://github.com/user-attachments/assets/9a6f525e-187f-4660-9b33-23f39d5072a1" />


## 5. Hardware Requirements

The hardware required for Unity depends on project complexity.

The following specifications are practical reference configurations, not official minimum system requirements.

| Component | Basic Learning | 3D Development | VR / 3DGS Development |
|---|---|---|---|
| CPU | Core i5 / Ryzen 5 class | Core i5 / i7 class | Core i7 / Ryzen 7 class or above |
| RAM | 8 GB | 16 GB | 32 GB or more |
| GPU | Compatible integrated GPU | Dedicated GPU | RTX 3060 class or above |
| VRAM | Project-dependent | 4–8 GB | 8–12 GB or more |
| Storage | SSD | 512 GB SSD | 1 TB SSD or more |

Large textures, complex scenes, training datasets and Unity project caches can consume substantial storage space.

### 5.1 My Actual Development Environment

| Component | Specification |
|---|---|
| Computer | Thirdwave XA7C-R48 |
| Operating System | Windows 11 Home 64-bit |
| CPU | Intel Core i7-13700F |
| CPU Cores / Threads | 16 / 24 |
| GPU | NVIDIA GeForce RTX 4080 |
| VRAM | 16 GB GDDR6X |
| RAM | 32 GB |
| Motherboard | ASRock B760 TW/D4 |
| NVIDIA Driver | 596.21 |
| CUDA Toolkit | 12.1 |
| Driver-Supported CUDA Version | 13.2 |
| Unity Editor | 6000.6.2f1 |
| Programming Language | C# |
| VR Headset | Meta Quest Series |
| AI Modeling Tool | Tripo AI |

The installed CUDA Toolkit version and the CUDA version reported by the NVIDIA driver are different measurements.

This workstation supports my current Unity development and GPU-based research workflows.

<!-- Insert hardware configuration screenshot here -->
<img width="1929" height="1600" alt="9da3e83436374c2688037023ea1e1b1d" src="https://github.com/user-attachments/assets/003f0e5e-8293-4eab-9330-2fada7410913" />


## 6. Installing Unity Development Modules

Open Unity Hub and navigate to:

**Installs → Install Editor**

Select an appropriate editor version and the development modules required by your target platform.

| Module | Purpose |
|---|---|
| Android Build Support | Building Android applications |
| Android SDK & NDK Tools | Android development and compilation |
| OpenJDK | Java-based Android build environment |
| Windows Build Support | Additional Windows build capabilities |
| Visual Studio | C# programming and debugging |

Android Build Support is particularly important when developing standalone applications for Meta Quest.

The required Android components must be installed for the editor version used by the project.

<!-- Insert Unity editor installation screenshot here -->
<img width="1929" height="1600" alt="789648eb63f34a44aeb574fc93ae8155" src="https://github.com/user-attachments/assets/fa70cde6-bfa2-4ee7-94f4-181839316106" />
<img width="1929" height="1600" alt="0bbc89d1bd1a42e7bac2a4ecf6f4119a" src="https://github.com/user-attachments/assets/0d963d85-73d5-49fe-94e2-74c0d49723ce" />

<!-- Insert development modules screenshot here -->

## 7. Creating Your First Unity Project

Open Unity Hub and select:

**Projects → New Project**

Common project templates include:

| Template | Application |
|---|---|
| 2D | Two-dimensional games |
| 3D Built-In | Traditional 3D projects |
| Universal 3D (URP) | Cross-platform 3D development |
| HDRP | High-fidelity rendering |
| VR | Virtual reality development, when available |

For standalone VR development, URP is worth considering because it provides a useful balance between visual quality and performance.

Enter a project name, select a storage location, and create the project.

<!-- Insert new project screenshot here -->


<img width="1929" height="1600" alt="0672a64ae8324348a66a093fd3b265e8" src="https://github.com/user-attachments/assets/65cb0018-357d-4850-b401-35d90be8afcf" />

## 8. Understanding the Unity Editor

The Unity interface consists of several important windows.

| Window | Function |
|---|---|
| Hierarchy | Lists objects in the current scene |
| Scene | Builds and edits the virtual environment |
| Game | Displays the application from the game camera |
| Inspector | Displays and modifies object properties |
| Project | Manages models, textures, scripts and other assets |
| Console | Displays logs, warnings and errors |

<!-- Insert actual Unity development interface here -->

<img width="3820" height="2077" alt="2e10c9ceac124f46b25fc67fd5ce3422" src="https://github.com/user-attachments/assets/347a44d0-851d-4f7e-9c16-510837a27b04" />

### 8.1 Essential Keyboard Shortcuts

| Shortcut | Function |
|---|---|
| Q | View tool |
| W | Move tool |
| E | Rotate tool |
| R | Scale tool |
| T | Rect tool |
| F | Focus on selected object |
| Ctrl + D | Duplicate |
| Ctrl + S | Save |
| Ctrl + Z | Undo |

These tools provide the foundation for constructing and editing a 3D environment.

### 8.2 Basic Scene Construction

A simple scene can be created by combining a ground plane, 3D objects, lighting and a camera.

Use the Transform component in the Inspector to adjust:

- Position
- Rotation
- Scale

Press the Play button to preview the scene.

## 9. Importing AI-Generated 3D Models

In the previous chapter, I introduced image-to-3D generation using Tripo AI.

The next step is to bring these generated assets into Unity.

```text
Reference Image
      ↓
Tripo AI
      ↓
FBX / GLB Model
      ↓
Unity Import
      ↓
Scene Construction
      ↓
Interactive VR Environment
```

### FBX Workflow

1. Export the generated model in FBX format.
2. Copy the model and associated textures into the Unity Assets folder.
3. Locate the model in the Project window.
4. Drag it into the Scene window.
5. Adjust its position, rotation and scale.
6. Configure materials and collision components as needed.

GLB models can also be imported using a compatible glTF importer.

### VR Performance Considerations

AI-generated assets may contain dense geometry and large textures.

Before using them in standalone VR applications, consider:

- Polygon reduction
- Texture compression
- Level of Detail (LOD)
- Simplified collision meshes
- Material optimization

A visually impressive model is not necessarily ready for real-time VR rendering.

Performance optimization will be covered in a future chapter.

---

## 10. Historical 3D Asset Showcase — Volume 02

Welcome to the second release of my AI-powered 3D asset collection!

As part of my ongoing AI + Unity + VR development series, I will continue sharing selected 3D models from my personal development experiments.

This release features three historical-themed 3D models created using AI-assisted modeling techniques.

### 10.1 Model Collection

| ID | Model Name | Format | File Size |
|---|---|---|---|
| 01 | Castle Fortress | GLB | 57.103 MiB |
| 02 | Historic Cannon | GLB | 54.424 MiB |
| 03 | Historic Fort | GLB | 54.758 MiB |

### Model Previews

<img width="2865" height="1820" alt="Historical 3D Asset Preview 1" src="https://github.com/user-attachments/assets/84f2e938-c2a8-4775-8ccb-ca2c50af3d89" />

<img width="2931" height="1839" alt="Historical 3D Asset Preview 2" src="https://github.com/user-attachments/assets/1b51e82d-a029-4e0a-a22c-9aa3de758f97" />

<img width="3440" height="1854" alt="Historical 3D Asset Preview 3" src="https://github.com/user-attachments/assets/2336809a-ed47-4b8b-a26f-7f659f8d29a7" />

### 10.2 Model 01 — Castle Fortress

A historical architectural asset suitable for medieval environments, historical games, virtual exhibitions, and immersive VR experiences.

Potential applications:

- Historical game environments
- Medieval castle scenes
- Virtual cultural exhibitions
- Interactive architectural visualization

### 10.3 Model 02 — Historic Cannon

A historical artillery model designed for historical game environments, museum exhibitions, and virtual historical reconstructions.

Potential applications:

- Historical scene decoration
- Virtual museums
- Educational simulations
- Interactive historical exhibitions

### 10.4 Model 03 — Historic Fort

A historical defensive structure suitable for fortress environments, cultural heritage visualization, and immersive virtual environments.

Potential applications:

- Historical environment reconstruction
- Fortress and defensive architecture
- VR exploration
- Cultural heritage visualization

### 10.5 Asset Features

- AI-assisted 3D model generation
- GLB model format
- Historical-themed asset collection
- Compatible with appropriate Unity and Blender import workflows
- Applicable to VR and AR development
- Reference images for further design and development

### 10.6 How to Use These Models

1. Download and extract the asset package.
2. Install a compatible glTF/GLB importer in Unity if required.
3. Import the models into the Unity project.
4. Drag the models into the scene.
5. Configure position, rotation, scale, materials, and collision components.
6. Optimize the assets according to the target platform.

The model optimization techniques introduced in Section 9 are particularly important for standalone Meta Quest applications.

These models are shared as development assets. Their polygon counts, texture specifications, and standalone VR performance have not yet been fully verified.

---

## 11. Asset Download

The complete historical 3D asset package is available on CSDN.

**[Download Historical 3D Asset Pack — Volume 02](https://download.csdn.net/download/qq_22146161/93986652)**

For Chinese readers, the complete Unity development tutorial is also available on CSDN.

**[Read the Chinese Tutorial on CSDN](https://blog.csdn.net/qq_22146161/article/details/171993682)**

### License and Usage

Usage and redistribution are subject to the applicable asset license and AI generation platform terms.

Commercial use and redistribution rights must be confirmed before resale.

---

## 12. Next Chapter — 3D Gaussian Splatting

In this chapter, we explored Unity installation, development environment setup, basic editor operations, and AI-generated 3D asset integration.

However, generating individual 3D objects is only one part of building a virtual world.

What if we want to reconstruct an entire real-world environment from photographs?

In the next chapter, I will introduce **3D Gaussian Splatting (3DGS)** and share my practical experiments with real-world scene reconstruction.

The upcoming chapter will cover:

- Introduction to 3D Gaussian Splatting
- Image acquisition and preparation
- 3D reconstruction software
- GPU-based training
- Real-world scene reconstruction
- Visualization of reconstructed scenes
- Potential integration with Unity and VR

I will also continue sharing additional AI-generated 3D models in future chapters.

---

## References

- [Unity Official Website](https://unity.com/)
- [Unity Download](https://unity.com/download)
- [Unity Release Archive](https://unity.com/releases/editor/archive)
- [Unity Learn](https://learn.unity.com/)
- [Unity Documentation](https://docs.unity.com/)
- [Tripo AI](https://www.tripo3d.ai/)

---

## Development Series Roadmap

**AI + Unity + VR Development: From 3D Model Generation to Virtual Reality Applications**

| Chapter | Topic | Status |
|---|---|---|
| 01 | [AI Image-to-3D Model Generation](../README.md) | Published |
| 02 | Unity Development Setup and Basic Operations | Current Chapter |
| 03 | 3D Gaussian Splatting and Scene Reconstruction | Coming Next |
| 04 | Meta Quest VR Development and Device Setup | Planned |
| 05 | Unity Virtual Scene Construction | Planned |
| 06 | Interactive Design and VR Game Development | Planned |
| 07 | Meta Developer Registration and Application Publishing | Planned |

Future releases will include historical architecture, modern environments, science fiction assets, and original game models.

---

## Thank You

Thank you for reading and following my development journey!

I hope these articles and 3D assets will be helpful to developers who are interested in artificial intelligence, Unity, 3D reconstruction, and virtual reality.

If you find this project useful, feel free to give this repository a star.

More development tutorials, practical experiences, and 3D models will be shared in future updates.

---

**Author: Jialong Wang**

AI · Unity · Virtual Reality · Computer Vision · 3D Reconstruction


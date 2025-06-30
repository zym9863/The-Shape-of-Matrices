[English Version](README_EN.md) | [中文版](README.md)

# The Shape of Matrices

An interactive 3D quadric surface visualization tool to help understand the geometric shapes and mathematical properties of matrices.

## 🌟 Project Overview

This project visualizes the geometric meaning of quadratic form matrices in 3D, making abstract linear algebra concepts intuitive. Users can adjust matrix parameters in real time, observe different types of quadric surfaces (ellipsoid, hyperboloid, paraboloid, etc.), and view corresponding mathematical analysis.

## ✨ Main Features

### 🎮 Interactive Parameter Control
- **Diagonal elements**: Adjust main diagonal elements (a₁₁, a₂₂, a₃₃) in real time
- **Off-diagonal elements**: Control off-diagonal elements (a₁₂, a₁₃, a₂₃)
- **Display controls**: Zoom, wireframe mode, axis toggle

### 📊 Math Analysis Panel
- **Eigenvalue calculation**: Real-time display of matrix eigenvalues
- **Definiteness check**: Automatically determine if the matrix is positive definite, negative definite, indefinite, or semi-definite
- **Matrix display**: Show the current matrix form

### 🎯 Preset Templates
- **Ellipsoid**: Example of a positive definite matrix
- **Hyperboloid**: Example of an indefinite matrix  
- **Saddle surface**: Classic saddle-shaped surface

## 🛠️ Tech Stack

- **Frontend**: TypeScript + Vite
- **3D Rendering**: Three.js
- **Math Computation**: Math.js
- **UI Controls**: lil-gui
- **Styling**: CSS3 (modern dark theme)

## 📁 Project Structure

```
src/
├── main.ts                      # App entry point
├── SimpleMatrixVisualization.ts # Main visualization class
├── MatrixAnalyzer.ts           # Matrix analysis tools
├── MatrixVisualization.ts      # Visualization base class
├── QuadricSurfaceRenderer.ts   # Quadric surface renderer
├── InfoPanel.ts                # Info panel component
└── style.css                   # Styles
```

### Core File Descriptions

#### `SimpleMatrixVisualization.ts`
- Main visualization engine
- Handles 3D scene setup, camera, lighting
- Maps matrix parameters to geometry
- Manages GUI controls

#### `MatrixAnalyzer.ts`  
- Matrix math analysis tools
- Computes eigenvalues and eigenvectors
- Checks definiteness
- Provides canonical form conversion

#### `QuadricSurfaceRenderer.ts`
- Dedicated quadric surface renderer
- Implements parameterizations for various quadrics
- Optimizes rendering performance

## 🚀 Quick Start

### Requirements
- Node.js 16+
- pnpm (recommended) or npm

### Install dependencies
```bash
pnpm install
```

### Development mode
```bash
pnpm dev
```

### Build project
```bash
pnpm build
```

### Preview build
```bash
pnpm preview
```

## 🎯 User Guide

1. **Start the app**: Run the dev server and open the app in your browser
2. **Adjust parameters**: Use the right control panel to change matrix parameters
3. **Observe changes**: See the 3D surface update in real time
4. **View analysis**: Check the math analysis in the left info panel
5. **Try presets**: Use different templates to quickly explore typical surfaces

## 📐 Mathematical Principles

### Quadratic Form Matrix
For a 3×3 symmetric matrix A:
```
A = [a  d  e]
    [d  b  f]
    [e  f  c]
```

The corresponding quadratic form: `f(x,y,z) = ax² + by² + cz² + 2dxy + 2exz + 2fyz`

### Geometric Meaning
- **Positive definite**: Ellipsoid (all eigenvalues > 0)
- **Negative definite**: No real solution set (all eigenvalues < 0)
- **Indefinite**: Hyperboloid (mixed eigenvalues)
- **Semi-definite**: Degenerate surface (zero eigenvalue exists)

## 🎨 UI Design

- **Modern dark theme**: Eye-friendly dark background
- **Real-time feedback**: Parameter changes take effect instantly
- **Intuitive colors**:
  - Positive eigenvalue: Green
  - Negative eigenvalue: Red  
  - Zero eigenvalue: Orange

## 🔧 Custom Development

### Add new surface types
1. Add a new render method in `QuadricSurfaceRenderer.ts`
2. Add a corresponding preset in `SimpleMatrixVisualization.ts`
3. Update GUI control options

### Extend math analysis
1. Add new analysis methods in `MatrixAnalyzer.ts`
2. Update info panel display logic
3. Add corresponding styles

## 🤝 Contributing

Contributions are welcome!

1. Fork this repo
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.

## 🙏 Acknowledgements

- [Three.js](https://threejs.org/) - Powerful 3D rendering library
- [Math.js](https://mathjs.org/) - Math computation tools
- [lil-gui](https://lil-gui.georgealways.com/) - Lightweight GUI controls
- [Vite](https://vitejs.dev/) - Fast build tool

---

If you find this project helpful, please give it a ⭐!

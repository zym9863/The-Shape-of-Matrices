import * as THREE from 'three';
import { GUI } from 'lil-gui';
import './style.css';

export class SimpleMatrixVisualization {
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private gui!: GUI;
  private currentMesh?: THREE.Mesh;
  private controls: any;
  private axesHelper?: THREE.AxesHelper;

  // 简化的矩阵参数
  private params = {
    a: 1,
    b: 1,
    c: 1,
    d: 0,
    e: 0,
    f: 0,
    scale: 3,
    wireframe: false,
    showAxes: true
  };

  constructor() {
    this.init();
    this.setupGUI();
    this.setupEventListeners();
    this.animate();
    this.updateVisualization();
  }

  private init() {
    // 场景设置
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x1a1a1a);

    // 相机设置
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.camera.position.set(8, 8, 8);
    this.camera.lookAt(0, 0, 0);

    // 渲染器设置
    const container = document.getElementById('canvas-container')!;
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.shadowMap.enabled = true;
    container.appendChild(this.renderer.domElement);

    // 初始化控制器
    this.initControls();
    this.setupLights();
  }

  private async initControls() {
    try {
      const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');
      this.controls = new OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.05;
    } catch (error) {
      console.warn('OrbitControls not loaded:', error);
    }
  }

  private setupLights() {
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    this.scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    this.scene.add(directionalLight);

    const fillLight = new THREE.DirectionalLight(0x4fc3f7, 0.3);
    fillLight.position.set(-10, -10, -5);
    this.scene.add(fillLight);
  }

  private setupGUI() {
    this.gui = new GUI();
    this.gui.title('矩阵参数控制');

    // 对角元素
    const diagonalFolder = this.gui.addFolder('对角元素');
    diagonalFolder.add(this.params, 'a', -5, 5, 0.1).name('a₁₁').onChange(() => this.updateVisualization());
    diagonalFolder.add(this.params, 'b', -5, 5, 0.1).name('a₂₂').onChange(() => this.updateVisualization());
    diagonalFolder.add(this.params, 'c', -5, 5, 0.1).name('a₃₃').onChange(() => this.updateVisualization());
    diagonalFolder.open();

    // 非对角元素
    const offDiagonalFolder = this.gui.addFolder('非对角元素');
    offDiagonalFolder.add(this.params, 'd', -3, 3, 0.1).name('a₁₂ = a₂₁').onChange(() => this.updateVisualization());
    offDiagonalFolder.add(this.params, 'e', -3, 3, 0.1).name('a₁₃ = a₃₁').onChange(() => this.updateVisualization());
    offDiagonalFolder.add(this.params, 'f', -3, 3, 0.1).name('a₂₃ = a₃₂').onChange(() => this.updateVisualization());
    offDiagonalFolder.open();

    // 显示控制
    const displayFolder = this.gui.addFolder('显示控制');
    displayFolder.add(this.params, 'scale', 1, 10, 0.5).name('缩放').onChange(() => this.updateVisualization());
    displayFolder.add(this.params, 'wireframe').name('线框模式').onChange(() => this.updateVisualization());
    displayFolder.add(this.params, 'showAxes').name('显示坐标轴').onChange(() => this.updateVisualization());
    displayFolder.open();

    // 预设
    const presetsFolder = this.gui.addFolder('预设');
    presetsFolder.add({ preset: () => this.loadPreset('ellipsoid') }, 'preset').name('椭球');
    presetsFolder.add({ preset: () => this.loadPreset('hyperboloid') }, 'preset').name('双曲面');
    presetsFolder.add({ preset: () => this.loadPreset('saddle') }, 'preset').name('马鞍面');
  }

  private loadPreset(type: string) {
    switch (type) {
      case 'ellipsoid':
        Object.assign(this.params, { a: 1, b: 2, c: 3, d: 0, e: 0, f: 0 });
        break;
      case 'hyperboloid':
        Object.assign(this.params, { a: 1, b: 1, c: -1, d: 0, e: 0, f: 0 });
        break;
      case 'saddle':
        Object.assign(this.params, { a: 1, b: -1, c: 0, d: 0, e: 0, f: 0 });
        break;
    }
    this.refreshGUI();
    this.updateVisualization();
  }

  private refreshGUI() {
    for (const controller of this.gui.controllers) {
      controller.updateDisplay();
    }
  }

  private updateVisualization() {
    // 移除之前的网格
    if (this.currentMesh) {
      this.scene.remove(this.currentMesh);
      this.currentMesh.geometry.dispose();
      if (Array.isArray(this.currentMesh.material)) {
        this.currentMesh.material.forEach(mat => mat.dispose());
      } else {
        this.currentMesh.material.dispose();
      }
    }

    // 创建新的几何体
    const geometry = this.createQuadricGeometry();
    
    // 创建材质
    const material = new THREE.MeshPhongMaterial({
      color: 0x4fc3f7,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide,
      wireframe: this.params.wireframe
    });

    this.currentMesh = new THREE.Mesh(geometry, material);
    this.scene.add(this.currentMesh);

    // 坐标轴显示控制
    if (this.params.showAxes) {
      if (!this.axesHelper) {
        this.axesHelper = new THREE.AxesHelper(5);
        this.scene.add(this.axesHelper);
      }
    } else {
      if (this.axesHelper) {
        this.scene.remove(this.axesHelper);
        this.axesHelper = undefined;
      }
    }

    // 更新信息显示
    this.updateInfo();
  }

  private createQuadricGeometry(): THREE.BufferGeometry {
    // 使用球面几何体作为基础
    const baseGeometry = new THREE.SphereGeometry(1, 32, 32);
    const positionAttribute = baseGeometry.getAttribute('position');
    const positions = positionAttribute.array as Float32Array;

    // 获取矩阵参数
    const { a, b, c, d, e, f, scale } = this.params;

    // 变换每个顶点
    for (let i = 0; i < positions.length; i += 3) {
      let x = positions[i];
      let y = positions[i + 1];
      let z = positions[i + 2];

      // 应用矩阵变换
      // 简化的椭球变换
      const scaleX = Math.sqrt(Math.abs(a)) * (a >= 0 ? 1 : 0.5);
      const scaleY = Math.sqrt(Math.abs(b)) * (b >= 0 ? 1 : 0.5);
      const scaleZ = Math.sqrt(Math.abs(c)) * (c >= 0 ? 1 : 0.5);

      // 基本缩放
      x *= scaleX;
      y *= scaleY;
      z *= scaleZ;

      // 添加非对角项的影响（旋转效果）
      const newX = x + d * y * 0.3 + e * z * 0.3;
      const newY = y + d * x * 0.3 + f * z * 0.3;
      const newZ = z + e * x * 0.3 + f * y * 0.3;

      // 应用总体缩放
      positions[i] = newX * scale;
      positions[i + 1] = newY * scale;
      positions[i + 2] = newZ * scale;
    }

    // 更新几何体
    positionAttribute.needsUpdate = true;
    baseGeometry.computeVertexNormals();

    return baseGeometry;
  }

  private updateInfo() {
    const { a, b, c, d, e, f } = this.params;
    
    // 计算特征值（简化计算）
    const eigenvalues = this.calculateEigenvalues(a, b, c, d, e, f);
    
    // 判断定性
    const definiteness = this.determineDefiniteness(eigenvalues);
    
    // 更新信息面板
    this.displayInfo(eigenvalues, definiteness);
  }

  private calculateEigenvalues(a: number, b: number, c: number, d: number, e: number, f: number): number[] {
    // 简化的特征值计算（仅对对角占优的情况）
    if (Math.abs(d) < 0.1 && Math.abs(e) < 0.1 && Math.abs(f) < 0.1) {
      return [a, b, c].sort((x, y) => y - x);
    }
    
    // 对于一般情况，使用近似方法
    const trace = a + b + c;
    const det = a * b * c + 2 * d * e * f - a * f * f - b * e * e - c * d * d;
    
    // 简化的特征值估算
    const lambda1 = trace / 3 + Math.sqrt(Math.abs(det)) / 3;
    const lambda2 = trace / 3;
    const lambda3 = trace / 3 - Math.sqrt(Math.abs(det)) / 3;
    
    return [lambda1, lambda2, lambda3];
  }

  private determineDefiniteness(eigenvalues: number[]): string {
    const positive = eigenvalues.filter(val => val > 0.01).length;
    const negative = eigenvalues.filter(val => val < -0.01).length;
    
    if (positive === 3) return '正定';
    if (negative === 3) return '负定';
    if (positive > 0 && negative > 0) return '不定';
    return '半定';
  }

  private displayInfo(eigenvalues: number[], definiteness: string) {
    const eigenElement = document.getElementById('eigenvalues')!;
    const defElement = document.getElementById('definiteness')!;
    const formElement = document.getElementById('standard-form')!;

    eigenElement.innerHTML = `
      <h4>特征值（近似）</h4>
      ${eigenvalues.map((val, i) => 
        `<div class="eigenvalue ${val > 0 ? 'positive' : val < 0 ? 'negative' : 'zero'}">
          λ${i+1} ≈ ${val.toFixed(3)}
        </div>`
      ).join('')}
    `;

    defElement.innerHTML = `
      <h4>二次型性质</h4>
      <div class="definiteness">${definiteness}</div>
    `;

    const { a, b, c } = this.params;
    formElement.innerHTML = `
      <h4>矩阵形式</h4>
      <div class="standard-form">
        A = [${a.toFixed(2)}, ${this.params.d.toFixed(2)}, ${this.params.e.toFixed(2)}]<br>
        &nbsp;&nbsp;&nbsp;&nbsp;[${this.params.d.toFixed(2)}, ${b.toFixed(2)}, ${this.params.f.toFixed(2)}]<br>
        &nbsp;&nbsp;&nbsp;&nbsp;[${this.params.e.toFixed(2)}, ${this.params.f.toFixed(2)}, ${c.toFixed(2)}]
      </div>
    `;
  }

  private setupEventListeners() {
    window.addEventListener('resize', () => this.onWindowResize());
  }

  private onWindowResize() {
    const container = document.getElementById('canvas-container')!;
    const width = container.clientWidth;
    const height = container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  private animate() {
    requestAnimationFrame(() => this.animate());

    if (this.controls) {
      this.controls.update();
    }

    this.renderer.render(this.scene, this.camera);
  }
}

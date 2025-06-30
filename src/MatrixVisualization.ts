import * as THREE from 'three';
import { GUI } from 'lil-gui';
import { MatrixAnalyzer } from './MatrixAnalyzer';
import { QuadricSurfaceRenderer } from './QuadricSurfaceRenderer';
import { InfoPanel } from './InfoPanel';
import './style.css';

export class MatrixVisualization {
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private gui!: GUI;
  private matrixAnalyzer!: MatrixAnalyzer;
  private surfaceRenderer!: QuadricSurfaceRenderer;
  private infoPanel!: InfoPanel;
  private controls: any;

  // 矩阵参数
  private params = {
    a11: 1,
    a12: 0,
    a13: 0,
    a22: 1,
    a23: 0,
    a33: 1,
    scale: 5,
    resolution: 100,
    showAxes: true,
    showEigenvectors: true,
    animation: false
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
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    this.camera.position.set(10, 10, 10);
    this.camera.lookAt(0, 0, 0);

    // 渲染器设置
    const container = document.getElementById('canvas-container')!;
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    // 初始化轨道控制器
    this.initControls();

    // 灯光设置
    this.setupLights();

    // 初始化各个组件
    this.matrixAnalyzer = new MatrixAnalyzer();
    this.surfaceRenderer = new QuadricSurfaceRenderer(this.scene);
    this.infoPanel = new InfoPanel();
  }

  private async initControls() {
    // 动态导入OrbitControls
    const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
  }

  private setupLights() {
    // 环境光
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    this.scene.add(ambientLight);

    // 主光源
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    this.scene.add(directionalLight);

    // 填充光
    const fillLight = new THREE.DirectionalLight(0x4fc3f7, 0.3);
    fillLight.position.set(-10, -10, -5);
    this.scene.add(fillLight);
  }

  private setupGUI() {
    this.gui = new GUI();
    this.gui.title('矩阵参数控制');

    // 矩阵参数文件夹
    const matrixFolder = this.gui.addFolder('对称矩阵 A');
    matrixFolder.add(this.params, 'a11', -5, 5, 0.1).name('a₁₁').onChange(() => this.updateVisualization());
    matrixFolder.add(this.params, 'a12', -5, 5, 0.1).name('a₁₂ = a₂₁').onChange(() => this.updateVisualization());
    matrixFolder.add(this.params, 'a13', -5, 5, 0.1).name('a₁₃ = a₃₁').onChange(() => this.updateVisualization());
    matrixFolder.add(this.params, 'a22', -5, 5, 0.1).name('a₂₂').onChange(() => this.updateVisualization());
    matrixFolder.add(this.params, 'a23', -5, 5, 0.1).name('a₂₃ = a₃₂').onChange(() => this.updateVisualization());
    matrixFolder.add(this.params, 'a33', -5, 5, 0.1).name('a₃₃').onChange(() => this.updateVisualization());
    matrixFolder.open();

    // 显示参数文件夹
    const displayFolder = this.gui.addFolder('显示设置');
    displayFolder.add(this.params, 'scale', 1, 20, 1).name('缩放').onChange(() => this.updateVisualization());
    displayFolder.add(this.params, 'resolution', 50, 200, 10).name('分辨率').onChange(() => this.updateVisualization());
    displayFolder.add(this.params, 'showAxes').name('显示坐标轴').onChange(() => this.updateVisualization());
    displayFolder.add(this.params, 'showEigenvectors').name('显示特征向量').onChange(() => this.updateVisualization());
    displayFolder.add(this.params, 'animation').name('动画模式');
    displayFolder.open();

    // 预设按钮
    const presetsFolder = this.gui.addFolder('预设矩阵');
    presetsFolder.add({ preset: () => this.loadPreset('ellipsoid') }, 'preset').name('椭球面');
    presetsFolder.add({ preset: () => this.loadPreset('hyperboloid1') }, 'preset').name('单叶双曲面');
    presetsFolder.add({ preset: () => this.loadPreset('hyperboloid2') }, 'preset').name('双叶双曲面');
    presetsFolder.add({ preset: () => this.loadPreset('paraboloid') }, 'preset').name('椭圆抛物面');
    presetsFolder.add({ preset: () => this.loadPreset('hyperbolic') }, 'preset').name('双曲抛物面');
    presetsFolder.open();
  }

  private loadPreset(type: string) {
    switch (type) {
      case 'ellipsoid':
        Object.assign(this.params, { a11: 1, a12: 0, a13: 0, a22: 4, a23: 0, a33: 9 });
        break;
      case 'hyperboloid1':
        Object.assign(this.params, { a11: 1, a12: 0, a13: 0, a22: 1, a23: 0, a33: -1 });
        break;
      case 'hyperboloid2':
        Object.assign(this.params, { a11: -1, a12: 0, a13: 0, a22: -1, a23: 0, a33: 1 });
        break;
      case 'paraboloid':
        Object.assign(this.params, { a11: 1, a12: 0, a13: 0, a22: 1, a23: 0, a33: 0 });
        break;
      case 'hyperbolic':
        Object.assign(this.params, { a11: 1, a12: 0, a13: 0, a22: -1, a23: 0, a33: 0 });
        break;
    }
    this.refreshGUI();
    this.updateVisualization();
  }

  private refreshGUI() {
    // 刷新GUI显示
    for (const controller of this.gui.controllers) {
      controller.updateDisplay();
    }
  }

  private updateVisualization() {
    // 构造矩阵
    const matrix = [
      [this.params.a11, this.params.a12, this.params.a13],
      [this.params.a12, this.params.a22, this.params.a23],
      [this.params.a13, this.params.a23, this.params.a33]
    ];

    // 分析矩阵
    const analysis = this.matrixAnalyzer.analyze(matrix);

    // 渲染曲面
    this.surfaceRenderer.render(matrix, this.params.scale, this.params.resolution);

    // 显示坐标轴和特征向量
    this.surfaceRenderer.showAxes(this.params.showAxes);
    this.surfaceRenderer.showEigenvectors(this.params.showEigenvectors, analysis.eigenVectors, analysis.eigenValues);

    // 更新信息面板
    this.infoPanel.update(analysis, matrix);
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

    // 动画模式
    if (this.params.animation) {
      const time = Date.now() * 0.001;
      this.params.a12 = Math.sin(time) * 2;
      this.params.a13 = Math.cos(time) * 2;
      this.refreshGUI();
      this.updateVisualization();
    }

    this.renderer.render(this.scene, this.camera);
  }
}

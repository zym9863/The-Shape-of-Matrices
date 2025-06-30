import * as THREE from 'three';

export class QuadricSurfaceRenderer {
  private scene: THREE.Scene;
  private currentSurface?: THREE.Mesh;
  private axesHelper?: THREE.AxesHelper;
  private eigenvectorHelpers: THREE.Group[] = [];

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  render(matrix: number[][], scale: number, resolution: number) {
    // 移除之前的曲面
    if (this.currentSurface) {
      this.scene.remove(this.currentSurface);
      this.currentSurface.geometry.dispose();
      if (Array.isArray(this.currentSurface.material)) {
        this.currentSurface.material.forEach(mat => mat.dispose());
      } else {
        this.currentSurface.material.dispose();
      }
    }

    // 创建新的曲面
    const geometry = this.createQuadricGeometry(matrix, scale, resolution);
    
    // 创建材质
    const material = new THREE.MeshPhongMaterial({
      color: 0x4fc3f7,
      transparent: true,
      opacity: 0.8,
      side: THREE.DoubleSide,
      wireframe: false
    });

    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x81c784,
      wireframe: true,
      transparent: true,
      opacity: 0.6
    });

    // 创建网格
    this.currentSurface = new THREE.Mesh(geometry, material);
    this.scene.add(this.currentSurface);

    // 添加线框
    const wireframeMesh = new THREE.Mesh(geometry, wireframeMaterial);
    this.scene.add(wireframeMesh);
  }

  private createQuadricGeometry(matrix: number[][], scale: number, resolution: number): THREE.BufferGeometry {
    const geometry = new THREE.BufferGeometry();
    const vertices: number[] = [];
    const indices: number[] = [];
    const normals: number[] = [];

    // 使用参数化方法生成点
    // 这里我们使用球坐标参数化并调整以适应二次曲面
    const thetaStep = (2 * Math.PI) / resolution;
    const phiStep = Math.PI / resolution;

    let vertexIndex = 0;

    for (let i = 0; i <= resolution; i++) {
      const phi = i * phiStep;
      
      for (let j = 0; j <= resolution; j++) {
        const theta = j * thetaStep;
        
        // 基本球面坐标
        let x = Math.sin(phi) * Math.cos(theta);
        let y = Math.sin(phi) * Math.sin(theta);
        let z = Math.cos(phi);

        // 应用矩阵变换来创建二次曲面
        const point = this.transformPoint([x, y, z], matrix, scale);
        
        vertices.push(point[0], point[1], point[2]);

        // 计算法向量
        const normal = this.computeNormal(point, matrix);
        normals.push(normal[0], normal[1], normal[2]);

        // 创建三角形索引
        if (i < resolution && j < resolution) {
          const current = vertexIndex;
          const next = vertexIndex + 1;
          const below = vertexIndex + resolution + 1;
          const belowNext = vertexIndex + resolution + 2;

          // 第一个三角形
          indices.push(current, below, next);
          // 第二个三角形
          indices.push(next, below, belowNext);
        }

        vertexIndex++;
      }
    }

    geometry.setIndex(indices);
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    
    return geometry;
  }

  private transformPoint(point: number[], matrix: number[][], scale: number): number[] {
    // 计算二次型的值并调整点的位置
    const [x, y, z] = point;
    
    // 计算二次型值
    const quadValue = this.evaluateQuadratic(matrix, x, y, z);
    
    // 根据二次型的值和特征值调整点的位置
    const factor = Math.abs(quadValue) > 1e-10 ? 1 / Math.sqrt(Math.abs(quadValue)) : 1;
    const adjustedFactor = Math.min(factor * scale, scale * 2);
    
    return [
      x * adjustedFactor,
      y * adjustedFactor,
      z * adjustedFactor
    ];
  }

  private evaluateQuadratic(matrix: number[][], x: number, y: number, z: number): number {
    const point = [x, y, z];
    let result = 0;
    
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        result += matrix[i][j] * point[i] * point[j];
      }
    }
    
    return result;
  }

  private computeNormal(point: number[], matrix: number[][]): number[] {
    // 计算梯度作为法向量
    const [x, y, z] = point;
    const gradient = [
      2 * (matrix[0][0] * x + matrix[0][1] * y + matrix[0][2] * z),
      2 * (matrix[1][0] * x + matrix[1][1] * y + matrix[1][2] * z),
      2 * (matrix[2][0] * x + matrix[2][1] * y + matrix[2][2] * z)
    ];

    // 归一化
    const length = Math.sqrt(gradient[0] ** 2 + gradient[1] ** 2 + gradient[2] ** 2);
    if (length > 1e-10) {
      return [gradient[0] / length, gradient[1] / length, gradient[2] / length];
    }
    
    return [0, 0, 1]; // 默认法向量
  }

  showAxes(show: boolean) {
    if (show && !this.axesHelper) {
      this.axesHelper = new THREE.AxesHelper(5);
      this.scene.add(this.axesHelper);
    } else if (!show && this.axesHelper) {
      this.scene.remove(this.axesHelper);
      this.axesHelper = undefined;
    }
  }

  showEigenvectors(show: boolean, eigenvectors: number[][], eigenvalues: number[]) {
    // 清除之前的特征向量
    this.eigenvectorHelpers.forEach(helper => {
      this.scene.remove(helper);
    });
    this.eigenvectorHelpers = [];

    if (show && eigenvectors.length === 3) {
      const colors = [0xff0000, 0x00ff00, 0x0000ff]; // 红、绿、蓝
      
      eigenvectors.forEach((vector, index) => {
        if (vector.length >= 3) {
          const group = new THREE.Group();
          
          // 特征向量箭头
          const direction = new THREE.Vector3(vector[0], vector[1], vector[2]).normalize();
          const origin = new THREE.Vector3(0, 0, 0);
          const length = Math.abs(eigenvalues[index]) > 1e-10 ? Math.min(Math.abs(eigenvalues[index]), 5) : 1;
          
          const arrowHelper = new THREE.ArrowHelper(direction, origin, length, colors[index], length * 0.2, length * 0.1);
          group.add(arrowHelper);
          
          // 添加标签（特征值）
          const labelGeometry = new THREE.PlaneGeometry(1, 0.5);
          const labelMaterial = new THREE.MeshBasicMaterial({ 
            color: colors[index],
            transparent: true,
            opacity: 0.8
          });
          const label = new THREE.Mesh(labelGeometry, labelMaterial);
          label.position.copy(direction.multiplyScalar(length + 0.5));
          label.lookAt(new THREE.Vector3(0, 0, 0));
          group.add(label);
          
          this.scene.add(group);
          this.eigenvectorHelpers.push(group);
        }
      });
    }
  }
}

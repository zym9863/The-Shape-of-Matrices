import { eigs, matrix, det, trace } from 'mathjs';

export interface MatrixAnalysis {
  eigenValues: number[];
  eigenVectors: number[][];
  definiteness: string;
  standardForm: string;
  determinant: number;
  trace: number;
}

export class MatrixAnalyzer {
  analyze(matrixData: number[][]): MatrixAnalysis {
    try {
      // 创建矩阵
      const A = matrix(matrixData);
      
      // 计算特征值和特征向量
      const eigenData = eigs(A);
      
      // 处理特征值
      let eigenValues: number[];
      if (Array.isArray(eigenData.values)) {
        eigenValues = eigenData.values as number[];
      } else {
        eigenValues = (eigenData.values as any).toArray();
      }
      
      // 处理特征向量
      const eigenVectors: number[][] = [];
      if (eigenData.eigenvectors) {
        eigenData.eigenvectors.forEach((ev: any) => {
          if (Array.isArray(ev.vector)) {
            eigenVectors.push(ev.vector as number[]);
          } else {
            eigenVectors.push((ev.vector as any).toArray());
          }
        });
      } else {
        // 默认单位向量
        eigenVectors.push([1, 0, 0], [0, 1, 0], [0, 0, 1]);
      }
      
      // 计算行列式和迹
      const determinant = det(A) as number;
      const traceValue = trace(A) as number;
      
      // 判断正定性
      const definiteness = this.determineDefiniteness(eigenValues);
      
      // 生成标准型
      const standardForm = this.generateStandardForm(eigenValues);
      
      return {
        eigenValues,
        eigenVectors,
        definiteness,
        standardForm,
        determinant,
        trace: traceValue
      };
    } catch (error) {
      console.error('Matrix analysis error:', error);
      return {
        eigenValues: [0, 0, 0],
        eigenVectors: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
        definiteness: '未知',
        standardForm: '分析失败',
        determinant: 0,
        trace: 0
      };
    }
  }

  private determineDefiniteness(eigenValues: number[]): string {
    const tolerance = 1e-10;
    const positive = eigenValues.filter(val => val > tolerance).length;
    const negative = eigenValues.filter(val => val < -tolerance).length;
    const zero = eigenValues.filter(val => Math.abs(val) <= tolerance).length;

    if (positive === 3) return '正定';
    if (negative === 3) return '负定';
    if (positive > 0 && negative > 0) return '不定';
    if (positive > 0 && zero > 0) return '半正定';
    if (negative > 0 && zero > 0) return '半负定';
    if (zero === 3) return '零矩阵';
    
    return '未确定';
  }

  private generateStandardForm(eigenValues: number[]): string {
    const terms: string[] = [];
    
    eigenValues.forEach((val, index) => {
      if (Math.abs(val) > 1e-10) {
        const coefficient = val.toFixed(2);
        const variable = `y${index + 1}²`;
        
        if (val > 0) {
          terms.push(`${coefficient}${variable}`);
        } else {
          terms.push(`${coefficient}${variable}`);
        }
      }
    });

    if (terms.length === 0) {
      return '0';
    }

    return terms.join(' + ').replace('+ -', '- ');
  }

  // 计算二次曲面方程的值
  evaluateQuadratic(matrix: number[][], x: number, y: number, z: number): number {
    const point = [x, y, z];
    let result = 0;
    
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        result += matrix[i][j] * point[i] * point[j];
      }
    }
    
    return result;
  }

  // 获取二次曲面的类型
  getSurfaceType(eigenValues: number[]): string {
    const positive = eigenValues.filter(val => val > 1e-10).length;
    const negative = eigenValues.filter(val => val < -1e-10).length;
    const zero = eigenValues.filter(val => Math.abs(val) <= 1e-10).length;

    if (positive === 3) return '椭球面';
    if (negative === 3) return '空集（虚椭球面）';
    if (positive === 2 && negative === 1) return '单叶双曲面';
    if (positive === 1 && negative === 2) return '双叶双曲面';
    if (positive === 2 && zero === 1) return '椭圆抛物面';
    if (positive === 1 && negative === 1 && zero === 1) return '双曲抛物面';
    if (positive === 1 && zero === 2) return '椭圆圆柱面';
    if (negative === 1 && zero === 2) return '椭圆圆柱面';
    if (positive === 1 && negative === 1 && zero === 1) return '双曲柱面';
    
    return '未知类型';
  }
}

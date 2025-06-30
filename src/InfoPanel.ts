import type { MatrixAnalysis } from './MatrixAnalyzer';

export class InfoPanel {
  private eigenvaluesElement: HTMLElement;
  private definitenessElement: HTMLElement;
  private standardFormElement: HTMLElement;

  constructor() {
    this.eigenvaluesElement = document.getElementById('eigenvalues')!;
    this.definitenessElement = document.getElementById('definiteness')!;
    this.standardFormElement = document.getElementById('standard-form')!;
  }

  update(analysis: MatrixAnalysis, matrix: number[][]) {
    this.updateEigenvalues(analysis.eigenValues);
    this.updateDefiniteness(analysis.definiteness);
    this.updateStandardForm(analysis.standardForm);
    this.updateMatrixDisplay(matrix);
  }

  private updateEigenvalues(eigenValues: number[]) {
    this.eigenvaluesElement.innerHTML = `
      <h4>特征值</h4>
      ${eigenValues.map((val, index) => {
        const className = val > 1e-10 ? 'positive' : (val < -1e-10 ? 'negative' : 'zero');
        return `<div class="eigenvalue ${className}">λ${index + 1} = ${val.toFixed(4)}</div>`;
      }).join('')}
    `;
  }

  private updateDefiniteness(definiteness: string) {
    const definitionMap: { [key: string]: string } = {
      '正定': '所有特征值都为正，曲面为椭球面',
      '负定': '所有特征值都为负，曲面为虚椭球面',
      '不定': '既有正特征值又有负特征值，曲面为双曲面',
      '半正定': '特征值非负，至少有一个为零',
      '半负定': '特征值非正，至少有一个为零',
      '零矩阵': '所有特征值都为零'
    };

    this.definitenessElement.innerHTML = `
      <h4>二次型性质</h4>
      <div class="definiteness">${definiteness}</div>
      <p>${definitionMap[definiteness] || '性质分析中...'}</p>
    `;
  }

  private updateStandardForm(standardForm: string) {
    this.standardFormElement.innerHTML = `
      <h4>标准形式</h4>
      <div class="standard-form">f(y₁, y₂, y₃) = ${standardForm}</div>
      <p>通过正交变换 x = Py 得到的标准形式</p>
    `;
  }

  private updateMatrixDisplay(_matrix: number[][]) {
    // 可以在这里添加矩阵显示功能
    // 暂时不实现，因为GUI已经显示了矩阵参数
  }

  // 添加一些数学解释的方法
  addMathematicalExplanation(eigenValues: number[]) {
    const explanationElement = document.createElement('div');
    explanationElement.className = 'mathematical-explanation';
    explanationElement.innerHTML = this.generateMathExplanation(eigenValues);
    
    // 添加到信息面板
    const infoPanel = document.getElementById('matrix-info')!;
    infoPanel.appendChild(explanationElement);
  }

  private generateMathExplanation(eigenValues: number[]): string {
    const positive = eigenValues.filter(val => val > 1e-10).length;
    const negative = eigenValues.filter(val => val < -1e-10).length;
    const zero = eigenValues.filter(val => Math.abs(val) <= 1e-10).length;

    let explanation = '<h4>几何解释</h4>';
    
    if (positive === 3) {
      explanation += '<p>三个正特征值：曲面为椭球面，是一个封闭的凸曲面。</p>';
    } else if (negative === 3) {
      explanation += '<p>三个负特征值：对应虚椭球面，在实数域内无解。</p>';
    } else if (positive === 2 && negative === 1) {
      explanation += '<p>两正一负：单叶双曲面，类似于冷却塔的形状。</p>';
    } else if (positive === 1 && negative === 2) {
      explanation += '<p>一正两负：双叶双曲面，由两个分离的部分组成。</p>';
    } else if (positive === 2 && zero === 1) {
      explanation += '<p>两正一零：椭圆抛物面，类似于碗状曲面。</p>';
    } else if (positive === 1 && negative === 1 && zero === 1) {
      explanation += '<p>一正一负一零：双曲抛物面，马鞍面形状。</p>';
    }

    return explanation;
  }
}

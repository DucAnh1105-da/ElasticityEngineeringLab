import type { Chapter } from './types';

export const CHAPTERS: Chapter[] = [
  {
    id: 'ch1',
    number: 1,
    title: 'Ký hiệu chỉ số và tensor cơ bản',
    titleEn: 'Index notation and basic tensors',
    summary:
      'Công cụ ngôn ngữ để viết các quan hệ cơ học một cách gọn và không lặp lại: biến số, quy ước Einstein, Kronecker, Levi-Civita, tích tensor và phép toán chỉ số. Đây là nền tảng để đọc và viết mọi phương trình ở các chương sau.',
    lessons: ['ch1-1'],
    prerequisites: ['Đại số vector, ma trận 3x3; đạo hàm một biến; ký hiệu nghiệm hình'],
    keyFormulaIds: ['idx-sum', 'kronecker', 'epsilon', 'tensor-product', 'symmetric-decomp'],
    commonMistakes: [
      'Tổng hợp chỉ số khi chỉ số chỉ xuất hiện một lần.',
      'Nhầm chỉ số trên xuống dưới với giá trị đại lượng, chứ không phải độ tăng/giảm.',
      'Quên đối xứng và tính thay đổi chéo của tensor khi nhân ma trận.',
    ],
    goals: [
      'Viết lại biểu thức vector/tensor theo chỉ số và đọc quy ước Einstein.',
      'Nhận diện Kronecker, Levi-Civita và các phép toán chỉ số cơ bản.',
      'Giải thích vì sao tensor ứng suất có 6 thành phần độc lập trong 3D.',
    ],
  },
  {
    id: 'ch2',
    number: 2,
    title: 'Quan hệ giữa biến dạng và chuyển vị',
    titleEn: 'Strain–displacement relations',
    summary:
      'Định nghĩa chuyển vị, biến dạng nhỏ và tensor biến dạng; liên hệ giữa tốc độ/gian đoạn chuyển vị với các thành phần biến dạng, kể cả thành phần gãy. Nêu điều kiện tính nhất quán và phân biệt biến dạng phẳng với trạng thái phẳng nói chung.',
    lessons: ['ch2-1'],
    prerequisites: ['Chương 1: ký hiệu chỉ số và đạo hàm vector', 'Đạo hàm riêng, đạo hàm bậc hai'],
    keyFormulaIds: ['deformation-gradient', 'small-strain', 'rigid-motion', 'compatibility', 'plane-strain-def'],
    commonMistakes: [
      'Dùng γxy như thể là một thành phần tensor trong công thức tính nhất quán.',
      'Bỏ điếu 1/2 khi định nghĩa εxy nhưng vẫn dùng γxy trong công thức Hooke.',
      'Nhầm biến dạng phẳng (εz=0) với trạng thái phẳng nói chung (σz=0).',
    ],
    goals: [
      'Tính tensor biến dạng từ trường chuyển vị và ngược lại trong các bài đơn giản.',
      'Phân biệt biến dạng dãn, gãy và chuyển động cứng.',
      'Viết điều kiện tính nhất quán và nhận biết khi nào nó cần dùng.',
    ],
  },
  {
    id: 'ch3',
    number: 3,
    title: 'Ứng suất và sự cân bằng cơ học',
    titleEn: 'Stress and mechanical equilibrium',
    summary:
      'Ứng suất Cauchy từ lực cắt trên mặt cắt; đối xứng tensor và số thành phần độc lập; ứng suất chính, đại lượng bất biến, vòng tròn Mohr; phương trình cân bằng và điều kiện biên trong Descartes và cực.',
    lessons: ['ch3-1', 'ch3-2'],
    prerequisites: ['Chương 1: tensor và chỉ số', 'Điều kiện cổ điển: cân bằng lực và mômen'],
    keyFormulaIds: ['traction', 'stress-symmetry', 'equilibrium', 'boundary-conditions', 'principal-eq', 'invariants', 'mohr-circle', 'principal-2d', 'max-shear', 'equilibrium-polar'],
    commonMistakes: [
      'Quên đối xứng σij và mặc định σxy = -σyx theo quy ước dấu khác nhau.',
      'Dùng nhầm γxy thay cho εxy trong công thức ứng suất chính.',
      'Lẫn điều kiện u trên S_u với điều kiện t trên S_t khi lập bài toán biên.',
    ],
    goals: [
      'Tính vectơ lực cắt và ứng suất trên mặt cắt bất kỳ.',
      'Tìm ứng suất chính, hướng chính và ứng suất cắt lớn nhất.',
      'Viết phương trình cân bằng và điều kiện biên cho bài toán 2D/3D, Descartes/cực.',
    ],
  },
  {
    id: 'ch4',
    number: 4,
    title: 'Ứng xử vật liệu đàn hồi tuyến tính',
    titleEn: 'Linear elastic material behavior',
    summary:
      'Đặc trưng vật liệu, quy tắc Hooke tổng quát và cho vật liệu đồng chất đẳng hướng; hệ số Lamé, môđun; các dạng 3D, ứng suất phẳng và biến dạng phẳng; năng lượng biến dạng và mật độ năng lượng. Đây là cầu nối giữa cơ học biến dạng và các bài toán giải trong chương 5–8.',
    lessons: ['ch4-1', 'ch4-2'],
    prerequisites: ['Chương 2–3: biến dạng và ứng suất', 'Đại số ma trận, giá trị riêng'],
    keyFormulaIds: ['hooke-general', 'hooke-21', 'iso-3d', 'lame-constants', 'plane-stress-hooke', 'plane-strain-hooke', 'energy-density', 'total-energy'],
    commonMistakes: [
      'Dùng E, ν cho biến dạng phẳng như ứng suất phẳng mà không đổi E′, ν′.',
      'Nhầm thành phần εxy tensor với γxy kĩ thuật khi tính năng lượng.',
      'Quên rằng λ có thể âm hoặc rất lớn khi ν gần 1/2 và kiểm tra điều kiện vật lý.',
    ],
    goals: [
      'Viết quan hệ ứng suất–biến dạng cho 3D và các trạng thái phẳng.',
      'Đổi chiều giữa E, ν, λ, μ, G, K và nhận biết môđun nào phù hợp với bài toán.',
      'Tính mật độ và tổng năng lượng biến dạng cho trạng thái tuyến tính.',
    ],
  },
  {
    id: 'ch5',
    number: 5,
    title: 'Bài toán phẳng trong hệ tọa độ Descartes',
    titleEn: 'Plane problems in Cartesian coordinates',
    summary:
      'Các phương trình cân bằng và tính nhất quán trong mặt phẳng, hàm ứng suất Airy, phương trình biharmonic và các nghiệm đa thức. Bài học đặt nền cho việc dựng nghiệm ứng suất thỏa cân bằng rồi biện luận điều kiện biên.',
    lessons: ['ch5-1', 'ch5-2'],
    prerequisites: ['Chương 3–4: cân bằng, Hooke 2D', 'Đạo hàm bậc bốn, hệ phương trình đạo hàm phần'],
    keyFormulaIds: ['plane-equilibrium', 'plane-compatibility', 'airie-2d', 'airie-biharmonic', 'polynomial-biharmonic'],
    commonMistakes: [
      'Dùng sai dấu trong τxy = -∂²φ/∂x∂y.',
      'Không kiểm tra tính đối xứng/tính xác định của nghiệm sau khi áp điều kiện biên.',
      'Nhầm điều kiện ứng suất phẳng với điều kiện chuyển vị biến dạng phẳng.',
    ],
    goals: [
      'Dựng hàm Airy từ các nghiệm biharmonic đơn giản.',
      'Tính ứng suất và biến dạng từ hàm Airy.',
      'Biện luận bài toán phẳng Descartes với điều kiện biên cho trước.',
    ],
  },
  {
    id: 'ch6',
    number: 6,
    title: 'Bài toán phẳng trong hệ tọa độ cực',
    titleEn: 'Plane problems in polar coordinates',
    summary:
      'Đổi biến sang tọa độ cực: đạo hàm, tensor biến dạng, cân bằng, hàm Airy và phương trình biharmonic cực. Ứng dụng vào các bài toán có đối xứng tròn và vật thể vòng tròn.',
    lessons: ['ch6-1', 'ch6-2'],
    prerequisites: ['Chương 5: Descartes, Airy, biharmonic', 'Toán tọa độ cực, đạo hàm riêng'],
    keyFormulaIds: ['polar-gradient', 'polar-strain', 'polar-equilibrium', 'polar-airie', 'polar-biharmonic'],
    commonMistakes: [
      'Sai hệ số 1/r trong đạo hàm và trong điều kiện biên.',
      'Dùng công thức Descartes trực tiếp cho các đại lượng theo e_r, e_θ mà không đổi cơ sở.',
      'Bỏ qua tính đơn trị/trung tâm tại gốc tọa độ khi n = 0.',
    ],
    goals: [
      'Chuyển đổi công thức Descartes sang cực một cách có hệ thống.',
      'Giải các bài toán phẳng có đối xứng tròn bằng hàm Airy cực.',
      'Áp dụng điều kiện biên tròn và kiểm tra nghiệm tại gốc.',
    ],
  },
  {
    id: 'ch7',
    number: 7,
    title: 'Bài toán tấm mỏng chịu uốn (Descartes)',
    titleEn: 'Thin-plate bending in Cartesian coordinates',
    summary:
      'Lý thuyết tấm mỏng Kirchhoff: giả thiết, động học, độ cứng uốn trụ, phương trình bậc bốn, điều kiện biên, ứng suất mômen và giải pháp Navier cho tấm chữ nhật ứng chịu phẳng chịu tải đều.',
    lessons: ['ch7-1', 'ch7-2'],
    prerequisites: ['Chương 4: Hooke 2D/3D, năng lượng', 'Chương 5: biharmonic, đạo hàm bậc bốn'],
    keyFormulaIds: ['kirchhoff-assumptions', 'plate-kinematics', 'plate-D', 'plate-equation', 'plate-stresses', 'boundary-plate', 'navier-plate', 'plate-energy'],
    commonMistakes: [
      'Dùng h^3 nhưng quên hệ số 12 và (1-ν²) trong D.',
      'Lẫn dấu của moment với độ võng theo quy ước.',
      'Áp điều kiện w=0 cho mọi cạnh khi thực tế là kẹp hoặc tự do.',
    ],
    goals: [
      'Viết phương trình tấm và điều kiện biên cho các chế độ kẹp, phẳng, tự do.',
      'Tính độ võng, mômen và lực cắt từ nghiệm Navier.',
      'Phân tích bài toán tấm Cartesian bằng nguyên lý biến phân/biện luận.',
    ],
  },
  {
    id: 'ch8',
    number: 8,
    title: 'Bài toán tấm mỏng chịu uốn (tọa độ trụ)',
    titleEn: 'Thin-plate bending in cylindrical coordinates',
    summary:
      'Mở rộng lý thuyết tấm mỏng sang tọa độ cực/trụ: phương trình, điều kiện biên, ứng suất mômen radial/ngang và các dạng nghiệm trục đối xứng. Đặt nền cho các bài tấm tròn chịu tải nội/외 cực.',
    lessons: ['ch8-1', 'ch8-2'],
    prerequisites: ['Chương 7: tấm Kirchhoff, Navier', 'Chương 6: tọa độ cực, biharmonic cực'],
    keyFormulaIds: ['polar-plate-equation', 'polar-plate-stresses', 'polar-plate-boundary', 'axisymmetric-plate'],
    commonMistakes: [
      'Sai công thức κθ hoặc Mθ khi chuyển từ Descartes sang cực.',
      'Quên điều kiện tại góc/r=0 để loại nghiệm không ổn định.',
      'Dùng điều kiện phẳng M_r=0 thay cho kẹp w=w,r=0.',
    ],
    goals: [
      'Viết phương trình tấm trụ và điều kiện biên tương ứng.',
      'Xây dựng nghiệm trục đối xứng và kiểm tra tại gốc.',
      'Áp dụng vào bài tấm tròn chịu tải nội/외 cực với biện luận cơ bản.',
    ],
  },
];

export const CHAPTER_MAP = new Map(CHAPTERS.map((chapter) => [chapter.id, chapter]));

export function getChapter(id: string): Chapter | undefined {
  return CHAPTER_MAP.get(id);
}
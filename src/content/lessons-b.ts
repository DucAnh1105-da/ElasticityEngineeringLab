import type { Lesson } from './types';

export const LESSONS_B: Lesson[] = [
  {
    id: 'ch4-1',
    chapterId: 'ch4',
    title: 'Đặc trưng vật liệu và quy tắc Hooke tổng quát',
    titleEn: 'Material characterization and the general Hooke’s law',
    summary:
      'Chương này liên kết tensor biến dạng với tensor ứng suất qua quan hệ cưỡng bức. Nêu đặc trưng vật liệu, quy tắc Hooke tổng quát, 21 hệ số độc lập, và trường hợp đồng chất đẳng hướng với hệ số Lamé. Đây là cầu nối giữa cơ học biến dạng và các bài toán giải ở các chương sau.',
    minutes: 50,
    objectives: [
      'Viết quan hệ σij = Cijkl εkl và giải thích các tính đối xứng của C.',
      'Đếm số hệ số cưỡng bức độc lập theo mức đối xứng vật liệu.',
      'Dùng Hooke 3D cho vật liệu đồng chất đẳng hướng, tính λ, μ, G, K.',
      'Nhận biết trạng thái ứng suất phẳng/biến dạng phẳng và viết các dạng Hooke tương ứng.',
    ],
    prerequisites: ['Chương 2–3: εij, σij, chỉ số', 'Đại số tensor, giá trị riêng'],
    content: [
      {
        t: 'p',
        x: 'Vật liệu được đặc trưng bởi quan hệ giữa ứng suất và biến dạng tại từng điểm, trong điều kiện nhiệt độ và quá trình tải xác định. Đối với vật liệu tuyến tính, đàn hồi và đẳng hướng, quan hệ này là hữu tuyến, đơn trị, không phụ thuộc lịch sử tải. Phương trình tổng quát là',
      },
      { t: 'math', tex: '\\sigma_{ij} = C_{ijkl} \\varepsilon_{kl}', display: true, caption: 'Quy tắc Hooke tổng quát (tensor cưỡng bức C).' },
      {
        t: 'p',
        x: 'Cijkl có các tính đối xứng: Cijkl = Cklij (đối xứng cặp, từ năng lượng), Cijkl = Cjikl (đối xứng i,j, từ σ đối xứng), Cijkl = Cijlk (đối xứng k,l, từ ε đối xứng). Các tính này giảm số hệ số độc lập. Trong 3D, 3×3×3×3 = 81 số hạng; với các đối xứng trên, tối đa 21 hệ số độc lập. Nếu vật liệu còn đối xứng thêm (cuba, hexagon, ...), số lượng hệ số độc lập tiếp tục giảm.',
      },
      { t: 'math', tex: 'C_{ijkl} = C_{klij} = C_{jikl} = C_{ijlk} \\;\\Rightarrow\\; \\text{tối đa 21 hệ số (3D)}', display: true, caption: 'Đếm hệ số cưỡng bức độc lập.' },
      {
        t: 'p',
        x: 'Vật liệu đồng chất đẳng hướng (isotropic) có quan hệ đối xứng cao nhất trong ba chiều: chỉ cần hai hằng số, thường là E và ν, hoặc λ và μ. Quy tắc Hooke là',
      },
      { t: 'math', tex: '\\sigma_{ij} = \\lambda \\varepsilon_{kk}\\delta_{ij} + 2\\mu \\varepsilon_{ij}', display: true, caption: 'Hooke 3D cho vật liệu đồng chất đẳng hướng.' },
      {
        t: 'p',
        x: 'Đảo quy tắc (từ ứng suất sang biến dạng) dùng E và ν:',
      },
      { t: 'math', tex: '\\varepsilon_{ij} = \\frac{1+\\nu}{E}\\sigma_{ij} - \\frac{\\nu}{E}\\sigma_{kk}\\delta_{ij}', display: true, caption: 'Đảo Hooke 3D.' },
      {
        t: 'p',
        x: 'Hệ số Lamé được định nghĩa từ E và ν; μ là môđun cắt G. Chú ý: không phải mọi cặp (E, ν) đều vật lý; cần E > 0 và -1 < ν < 1/2 để λ, μ, K, G dương (hoặc tối thiểu ổn định).',
      },
      { t: 'math', tex: '\\lambda = \\frac{E\\nu}{(1+\\nu)(1-2\\nu)}, \\quad \\mu = G = \\frac{E}{2(1+\\nu)}, \\quad K = \\lambda + \\frac{2}{3}\\mu', display: true, caption: 'Hệ số Lamé và môđun thể tích.' },
      {
        t: 'p',
        x: 'Với trạng thái ứng suất phẳng (plane stress), σz = τxz = τyz = 0. Phần trong mặt phẳng vẫn dùng công thức 3D với σz = 0; độ dày z co/giãn theo εz = -ν/E(σx + σy). Với biến dạng phẳng (plane strain), εz = γxz = γyz = 0; phần trong mặt phẳng tương đương một vật liệu với E′ = E/(1-ν²), ν′ = ν/(1-ν), trong khi σz có thể khác 0 và εz = 0 nên không đóng góp vào công biến dạng theo phương z.',
      },
      { t: 'math', tex: 'E^\\prime = \\frac{E}{1-\\nu^2}, \\quad \\nu^\\prime = \\frac{\\nu}{1-\\nu}', display: true, caption: 'Hệ số hiệu dụng cho biến dạng phẳng.' },
      {
        t: 'example',
        title: 'Ví dụ 4.1 — Hooke ứng suất phẳng',
        problem: 'Vật liệu E = 200 GPa, ν = 0.3; trạng thái ứng suất phẳng với εx = 200×10⁻⁶, εy = -100×10⁻⁶, γxy = 50×10⁻⁶. Tính σx, σy, τxy, εz và mật độ năng lượng biến dạng.',
        solution: [
          { t: 'p', x: 'Dùng σx = E/(1-ν²)(εx + ν εy), σy = E/(1-ν²)(εy + ν εx), τxy = Gγxy, với G = E/[2(1+ν)].' },
          { t: 'math', tex: '\\frac{E}{1-\\nu^2} = \\frac{200\\times10^9}{0.91} \\approx 219.78\\times10^9 \\ \\text{Pa}', display: true },
          { t: 'math', tex: '\\sigma_x \\approx 219.78\\times10^9(200-30)\\times10^{-6} \\approx 37.36\\times10^6 \\ \\text{Pa} = 37.36\\ \\text{MPa}', display: true },
          { t: 'math', tex: '\\sigma_y \\approx 219.78\\times10^9(-100+60)\\times10^{-6} \\approx -8.79\\ \\text{MPa}', display: true },
          { t: 'math', tex: '\\tau_{xy} = \\frac{200\\times10^9}{2(1.3)}(50\\times10^{-6}) \\approx 3.85\\ \\text{MPa}', display: true },
          { t: 'math', tex: '\\varepsilon_z = -\\frac{\\nu}{E}(\\sigma_x+\\sigma_y) \\approx -4.29\\times10^{-5}', display: true },
          { t: 'math', tex: 'w = \\tfrac{1}{2}(\\sigma_x\\varepsilon_x + \\sigma_y\\varepsilon_y + \\tau_{xy}\\gamma_{xy}) \\approx 4.27\\times10^3 \\ \\text{J/m}^3', display: true },
          { t: 'callout', tone: 'info', title: 'Lưu ý đơn vị', x: 'E ở Pa, biến dạng không thứ nguyên, σ ở Pa. Khi báo MPa, đổi Pa sang MPa bằng cách chia 10⁶. εz là độ co dày tương đối; không phải độ dày tuyệt đối.' },
        ],
        result: 'σx ≈ 37.36 MPa, σy ≈ -8.79 MPa, τxy ≈ 3.85 MPa, εz ≈ -4.29×10⁻⁵, w ≈ 4.27 kJ/m³.',
      },
      { t: 'exids', ids: ['ex-4-1', 'ex-4-2', 'ex-4-3', 'ex-4-4', 'ex-4-5'] },
      { t: 'formulaIds', ids: ['hooke-general', 'hooke-21', 'iso-3d', 'lame-constants', 'plane-stress-hooke'] },
      { t: 'p', x: 'Tóm lại: Hooke tổng quát là σij = Cijkl εkl; vật liệu đồng chất đẳng hướng chỉ cần E, ν (hoặc λ, μ); ứng suất phẳng/biến dạng phẳng là các ràng buộc bổ sung, không phải thay thế ngầm định Hooke.' },
    ],
    formulaIds: ['hooke-general', 'hooke-21', 'iso-3d', 'lame-constants', 'plane-stress-hooke'],
    exerciseIds: ['ex-4-1', 'ex-4-2', 'ex-4-3', 'ex-4-4', 'ex-4-5'],
    keyTakeaways: [
      'σij = Cijkl εkl; tối đa 21 hệ số độc lập 3D.',
      'Đồng chất đẳng hướng: σij = λ εkk δij + 2μ εij; λ, μ từ E, ν.',
      'Plane stress: σz=0; plane strain: εz=0; mỗi trạng thái có hệ số hiệu dụng riêng.',
    ],
    references: [
      { author: 'BK Study Library', title: 'Lý thuyết đàn hồi — Chương 4: Ứng xử vật liệu đàn hồi tuyến tính (AS2011)', year: 2026, url: 'https://bk-study-library.github.io/hcmut-library/mon/ly-thuyet-dan-hoi/', kind: 'hcmut' },
      { author: 'S. Timoshenko, J. N. Goodier', title: 'Theory of Elasticity', year: 1970, locator: 'Ch. 4', kind: 'textbook' },
    ],
  },
  {
    id: 'ch4-2',
    chapterId: 'ch4',
    title: 'Hooke 3D, trạng thái phẳng và năng lượng biến dạng',
    titleEn: '3D Hooke, plane states, and strain energy',
    summary:
      'Hoàn thiện mối liên hệ giữa Hooke 3D, ứng suất phẳng và biến dạng phẳng; so sánh hệ số hiệu dụng; tính mật độ và tổng năng lượng biến dạng; kiểm tra tính nhất quán giữa các dạng công thức.',
    minutes: 40,
    objectives: [
      'Chuyển đổi giữa các môđun E, ν, λ, μ, G, K và nhận biết môđun nào dùng ở trạng thái nào.',
      'Viết quan hệ Hooke cho ứng suất phẳng/biến dạng phẳng từ Hooke 3D.',
      'Tính mật độ năng lượng w = 1/2 σij εij và tổng U = ∫w dV.',
      'Phát hiện lỗi phổ biến khi trộn γxy với εxy hoặc E với E′.',
    ],
    prerequisites: ['Chương 4.1', 'Đại số ma trận, tích trong'],
    content: [
      {
        t: 'p',
        x: 'Hooke 3D áp dụng cho mọi điểm trong vật; các trạng thái phẳng là các ràng buộc bổ sung trên trường biến dạng/ứng suất, không làm thay đổi bản chất vật liệu. Vì vậy, trước khi dùng E′ hoặc E, cần xác định rõ εz = 0 hay σz = 0.',
      },
      {
        t: 'p',
        x: 'Với ứng suất phẳng, σz = 0. Từ Hooke 3D, phần x-y là',
      },
      { t: 'math', tex: '\\sigma_x = \\frac{E}{1-\\nu^2}(\\varepsilon_x+\\nu\\varepsilon_y), \\quad \\sigma_y = \\frac{E}{1-\\nu^2}(\\varepsilon_y+\\nu\\varepsilon_x), \\quad \\tau_{xy} = G\\gamma_{xy}', display: true, caption: 'Hooke ứng suất phẳng.' },
      {
        t: 'p',
        x: 'Với biến dạng phẳng, εz = 0. Có hai cách: (a) dùng Hooke 3D và giải σz từ điều kiện εz=0; (b) dùng E′, ν′ cho phần trong mặt phẳng. Cách (b) chỉ đúng cho các thành phần trong mặt phẳng; σz vẫn có thể lớn và cần tính riêng nếu cần.',
      },
      { t: 'math', tex: '\\sigma_x = \\frac{E^\\prime}{1-\\nu^{\\prime2}}(\\varepsilon_x+\\nu^\\prime\\varepsilon_y), \\quad \\sigma_y = \\frac{E^\\prime}{1-\\nu^{\\prime2}}(\\varepsilon_y+\\nu^\\prime\\varepsilon_x), \\quad \\tau_{xy} = G\\gamma_{xy}', display: true, caption: 'Hooke biến dạng phẳng (phần trong mặt phẳng).' },
      {
        t: 'p',
        x: 'Mật độ năng lượng biến dạng cho vật liệu tuyến tính là',
      },
      { t: 'math', tex: 'w = \\tfrac{1}{2}\\sigma_{ij}\\varepsilon_{ij} = \\tfrac{1}{2}\\lambda(\\varepsilon_{kk})^2 + \\mu \\varepsilon_{ij}\\varepsilon_{ij}', display: true, caption: 'Mật độ năng lượng.' },
      { t: 'math', tex: 'U = \\int_V w \\, dV', display: true, caption: 'Tổng năng lượng biến dạng.' },
      {
        t: 'p',
        x: 'Đối với trạng thái phẳng, chỉ cần cộng các thành phần trong mặt phẳng nếu σz=0 (ứng suất phẳng) hoặc εz=0 và σz không làm việc (biến dạng phẳng). Nếu dùng γxy kĩ thuật, số hạng cắt là 1/2 τxy γxy = 2μ εxy²; đừng nhân 2 hai lần.',
      },
      {
        t: 'example',
        title: 'Ví dụ 4.2 — So sánh ứng suất phẳng và biến dạng phẳng',
        problem: 'E = 210 GPa, ν = 0.3. Cho εx = 100×10⁻⁶, εy = -50×10⁻⁶, γxy = 0. (a) Xác định σx, σy trong ứng suất phẳng. (b) Xác định σx, σy, σz trong biến dạng phẳng.',
        solution: [
          { t: 'p', x: '(a) Ứng suất phẳng: factor = E/(1-ν²) = 210/0.91 = 230.77 GPa. σx = factor(100 + 0.3(-50))×10⁻⁶ = 230.77×85×10⁻⁶ GPa = 19.62 MPa; σy = factor(-50 + 0.3×100) = 230.77×(-20)×10⁻⁶ = -4.62 MPa.' },
          { t: 'p', x: '(b) Biến dạng phẳng: E′ = 210/0.91 = 230.77 GPa; ν′ = 0.3/0.7 = 0.42857. factor′ = E′/(1-ν′²) = 282.69 GPa. σx = 282.69×(100-21.43)×10⁻⁶ = 22.21 MPa; σy = 282.69×(-50+42.86)×10⁻⁶ = -2.02 MPa.' },
          { t: 'p', x: 'σz từ Hooke 3D: σz = λ(εx+εy), với λ = Eν/[(1+ν)(1-2ν)] = 210×0.3/(1.3×0.4) = 121.15 GPa. εx+εy = 50×10⁻⁶, nên σz ≈ 6.06 MPa. Đây là ứng suất dọc không có biến dạng dọc.' },
          { t: 'callout', tone: 'warn', title: 'Không đồng nhất hai trạng thái', x: 'Cùng εx, εy nhưng σx, σy khác nhau giữa ứng suất phẳng và biến dạng phẳng; σz chỉ xuất hiện trong biến dạng phẳng. Khi chọn mô hình, phải nêu rõ ràng buộc.' },
        ],
        result: 'Ứng suất phẳng: σx ≈ 19.62 MPa, σy ≈ -4.62 MPa. Biến dạng phẳng: σx ≈ 22.21 MPa, σy ≈ -2.02 MPa, σz ≈ 6.06 MPa.',
      },
      { t: 'exids', ids: ['ex-4-6', 'ex-4-7', 'ex-4-8', 'ex-4-9', 'ex-4-10'] },
      { t: 'formulaIds', ids: ['plane-stress-hooke', 'plane-strain-hooke', 'energy-density', 'total-energy', 'lame-constants'] },
      { t: 'p', x: 'Kiểm tra chéo: với ν=0, E′=E, ν′=0, hai mô hình trùng nhau; với ν→0.5⁻, λ và K tăng rất lớn (đàn hồi gần đẳng tích), nhưng E, G vẫn hữu hạn. Đây là dấu hiệu vật lý cần kiểm tra khi dùng số liệu.' },
    ],
    formulaIds: ['plane-stress-hooke', 'plane-strain-hooke', 'energy-density', 'total-energy', 'lame-constants'],
    exerciseIds: ['ex-4-6', 'ex-4-7', 'ex-4-8', 'ex-4-9', 'ex-4-10'],
    keyTakeaways: [
      'Plane stress σz=0; plane strain εz=0; không hoán đổi hai ràng buộc.',
      'E′, ν′ chỉ cho phần trong mặt phẳng của biến dạng phẳng.',
      'w = 1/2 σij εij; cẩn thận γxy = 2εxy.',
    ],
    references: [
      { author: 'BK Study Library', title: 'Lý thuyết đàn hồi — Chương 4: Ứng xử vật liệu đàn hồi tuyến tính (AS2011)', year: 2026, url: 'https://bk-study-library.github.io/hcmut-library/mon/ly-thuyet-dan-hoi/', kind: 'hcmut' },
      { author: 'S. Timoshenko, J. N. Goodier', title: 'Theory of Elasticity', year: 1970, locator: 'Ch. 4', kind: 'textbook' },
    ],
  },
  {
    id: 'ch5-1',
    chapterId: 'ch5',
    title: 'Bài toán phẳng Descartes: cân bằng, tính nhất quán và hàm Airy',
    titleEn: 'Cartesian plane problems: equilibrium, compatibility, and Airy function',
    summary:
      'Tổng hợp phương trình cân bằng và tính nhất quán 2D, xây dựng hàm ứng suất Airy tự động thỏa cân bằng, và dùng phương trình biharmonic để tìm φ. Trình bày các nghiệm đa thức và cách kiểm tra.',
    minutes: 50,
    objectives: [
      'Viết cân bằng và nhất quán 2D; phân biệt εxy tensor với γxy.',
      'Xây dựng σ từ φ theo công thức Airy và giải thích vì sao cân bằng tự động.',
      'Giải ∇⁴φ = 0 với các nghiệm đa thức bậc thấp.',
      'Kiểm tra nghiệm bằng đạo hàm và điều kiện biên cơ bản.',
    ],
    prerequisites: ['Chương 3–4: cân bằng, Hooke 2D', 'Đạo hàm bậc bốn'],
    content: [
      {
        t: 'p',
        x: 'Trong trạng thái phẳng, ứng suất có ba thành phần độc lập σx, σy, τxy. Cân bằng cho hai phương trình; tính nhất quán cho một phương trình (với εxy tensor) vì ε phải đến từ một trường u. Nếu dùng γxy kĩ thuật, hệ số trong điều kiện nhất quán đổi.',
      },
      { t: 'math', tex: '\\frac{\\partial \\sigma_x}{\\partial x} + \\frac{\\partial \\tau_{xy}}{\\partial y} + b_x = 0, \\quad \\frac{\\partial \\tau_{xy}}{\\partial x} + \\frac{\\partial \\sigma_y}{\\partial y} + b_y = 0', display: true, caption: 'Cân bằng 2D.' },
      { t: 'math', tex: '\\frac{\\partial^2 \\varepsilon_x}{\\partial y^2} + \\frac{\\partial^2 \\varepsilon_y}{\\partial x^2} - 2\\frac{\\partial^2 \\varepsilon_{xy}}{\\partial x\\partial y} = 0', display: true, caption: 'Nhất quán 2D (εxy tensor).' },
      {
        t: 'p',
        x: 'Hàm ứng suất Airy φ(x,y) được định nghĩa để các công thức',
      },
      { t: 'math', tex: '\\sigma_x = \\frac{\\partial^2 \\varphi}{\\partial y^2}, \\quad \\sigma_y = \\frac{\\partial^2 \\varphi}{\\partial x^2}, \\quad \\tau_{xy} = -\\frac{\\partial^2 \\varphi}{\\partial x\\partial y}', display: true, caption: 'Công thức Airy.' },
      {
        t: 'p',
        x: 'Thay vào cân bằng, các đạo hàm bậc ba của φ triệt tiêu, nên cân bằng tự động thỏa. Điều kiện còn lại là ∇⁴φ = 0 (không lực bản thân). Nếu có lực bản thân, ∇⁴φ = -∂bx/∂y + ∂by/∂x.',
      },
      { t: 'math', tex: '\\nabla^4 \\varphi = \\frac{\\partial^4 \\varphi}{\\partial x^4} + 2\\frac{\\partial^4 \\varphi}{\\partial x^2\\partial y^2} + \\frac{\\partial^4 \\varphi}{\\partial y^4} = 0', display: true, caption: 'Phương trình biharmonic.' },
      {
        t: 'p',
        x: 'Các nghiệm đa thức bậc không quá 4 thường được dùng cho các bài toán có ứng suất đa thức. Ví dụ φ = 1, x, y, x², xy, y², x³, x²y, xy², y³, x⁴, x³y, x²y², xy³, y⁴. Không phải mọi đa thức bậc 4 đều là nghiệm? Thực tế mọi đa thức bậc ≤ 4 có ∇⁴=0; bậc 5 có thể không. Cần kiểm tra từng trường hợp.',
      },
      {
        t: 'example',
        title: 'Ví dụ 5.1 — Hàm Airy φ = (τ0/2)xy²',
        problem: 'Cho φ = (τ0/2)xy². Tính σx, σy, τxy; kiểm tra cân bằng và ∇⁴φ = 0; giải thích giới hạn của dạng nghiệm này.',
        solution: [
          { t: 'p', x: 'φ,y = τ0 xy; φ,yy = τ0 x → σx = τ0 x. φ,x = (τ0/2)y²; φ,xx = 0 → σy = 0. φ,xy = τ0 y; τxy = -τ0 y.' },
          { t: 'math', tex: '\\sigma_x = \\tau_0 x, \\quad \\sigma_y = 0, \\quad \\tau_{xy} = -\\tau_0 y', display: true },
          { t: 'p', x: 'Cân bằng: ∂σx/∂x = τ0; ∂τxy/∂y = -τ0; tổng = 0. Phương trình thứ hai: ∂τxy/∂x = 0; ∂σy/∂y = 0. Đủ.' },
          { t: 'p', x: '∇⁴φ = 0 vì φ là đa thức bậc 3. Đây là trường ứng suất có σx tuyến tính theo x và τxy tuyến tính theo y, không phải ứng suất đều; cần kiểm tra điều kiện biên trước khi dùng.' },
        ],
        result: 'σx = τ0 x, σy = 0, τxy = -τ0 y; cân bằng và biharmonic thỏa.',
      },
      { t: 'callout', tone: 'warn', title: 'Lỗi thường gặp', x: 'Dùng τxy = +∂²φ/∂x∂y (sai dấu); quên hệ số 2 trong nhất quán khi dùng γxy; giả định φ đa thức bậc 4 luôn thoả điều kiện biên; không kiểm tra σz/τxz/τyz trong trạng thái phẳng.' },
      { t: 'exids', ids: ['ex-5-1', 'ex-5-2', 'ex-5-3', 'ex-5-4', 'ex-5-5'] },
      { t: 'formulaIds', ids: ['plane-equilibrium', 'plane-compatibility', 'airie-2d', 'airie-biharmonic', 'polynomial-biharmonic'] },
      { t: 'p', x: 'Tóm lại: φ biến bài toán 3 ẩn ứng suất thành một hàm cần giải ∇⁴φ=0; công thức Airy tự thỏa cân bằng; điều kiện biên mới là phần còn lại. Chương 5.2 sẽ dùng φ để biện luận bài toán cụ thể.' },
    ],
    formulaIds: ['plane-equilibrium', 'plane-compatibility', 'airie-2d', 'airie-biharmonic', 'polynomial-biharmonic'],
    exerciseIds: ['ex-5-1', 'ex-5-2', 'ex-5-3', 'ex-5-4', 'ex-5-5'],
    keyTakeaways: [
      'Airy: σx=φ,yy, σy=φ,xx, τxy=-φ,xy; cân bằng tự động.',
      '∇⁴φ=0 (không lực bản thân); có lực bản thân thì RHS khác 0.',
      'Đa thức bậc ≤ 4 là nghiệm biharmonic; vẫn phải kiểm tra điều kiện biên.',
    ],
    references: [
      { author: 'BK Study Library', title: 'Lý thuyết đàn hồi — Chương 5: Bài toán phẳng trong hệ tọa độ Descartes (AS2011)', year: 2026, url: 'https://bk-study-library.github.io/hcmut-library/mon/ly-thuyet-dan-hoi/', kind: 'hcmut' },
      { author: 'S. Timoshenko, J. N. Goodier', title: 'Theory of Elasticity', year: 1970, locator: 'Ch. 5', kind: 'textbook' },
    ],
  },
  {
    id: 'ch5-2',
    chapterId: 'ch5',
    title: 'Biện luận bài toán phẳng Descartes và điều kiện biên',
    titleEn: 'Cartesian plane boundary-value problems',
    summary:
      'Từ hàm Airy, áp dụng điều kiện biên để xác định hằng số, tính ứng suất/biến dạng, và kiểm tra tính nhất quán. Trình bày quy trình biện luận và một ví dụ liên hệ biến dạng ứng suất phẳng.',
    minutes: 40,
    objectives: [
      'Áp dụng điều kiện biên trên cạnh thẳng/đầu vào nghiệm φ đa thức.',
      'Tính σ, ε, γ từ φ và Hooke ứng suất phẳng.',
      'Kiểm tra cân bằng, nhất quán và điều kiện biên sau khi xác định hằng số.',
      'Nhận biết bài toán thiếu/ thừa điều kiện biên.',
    ],
    prerequisites: ['Chương 5.1', 'Chương 4: Hooke ứng suất phẳng'],
    content: [
      {
        t: 'p',
        x: 'Quy trình điển hình: (1) chọn dạng φ phù hợp với kích thước/tải; (2) tính σ từ φ; (3) dùng Hooke ứng suất phẳng để tính ε, γ; (4) áp điều kiện biên để tìm hằng số; (5) kiểm tra lại cân bằng, nhất quán và điều kiện biên. Điều kiện biên có thể là u cho trước, t cho trước, hoặc hỗn hợp.',
      },
      {
        t: 'p',
        x: 'Với φ đa thức bậc ≤ 4, ứng suất là đa thức bậc ≤ 2. Điều kiện biên trên cạnh thẳng thường dẫn đến phương trình đại số cho hằng số. Nếu bài toán có tải phức tạp hơn, cần nghiệm phi đa thức hoặc giải tích số; đây là giới hạn của phương pháp Airy đa thức.',
      },
      {
        t: 'example',
        title: 'Ví dụ 5.2 — Từ φ = (τ0/2)xy² đến biến dạng ứng suất phẳng',
        problem: 'Tiếp tục ví dụ 5.1 với τ0 = 10 MPa, E = 200 GPa, ν = 0.3, trạng thái ứng suất phẳng. Tính εx, εy, γxy tại một điểm (x, y) và kiểm tra điều kiện nhất quán 2D.',
        solution: [
          { t: 'p', x: 'Ứng suất: σx = τ0 x, σy = 0, τxy = -τ0 y. Hooke ứng suất phẳng: εx = (σx - νσy)/E = τ0 x/E; εy = (σy - νσx)/E = -ν τ0 x/E; γxy = τxy/G = -τ0 y/G.' },
          { t: 'math', tex: '\\varepsilon_x = \\frac{\\tau_0 x}{E}, \\quad \\varepsilon_y = -\\frac{\\nu \\tau_0 x}{E}, \\quad \\gamma_{xy} = -\\frac{\\tau_0 y}{G}', display: true },
          { t: 'p', x: 'Nhất quán: ∂²εx/∂y² = 0; ∂²εy/∂x² = 0; ∂²εxy/∂x∂y = 0 (vì εxy không phụ thuộc x); tổng = 0. Thỏa. Nếu y phụ thuộc x trong biên, cần tính lại.' },
          { t: 'callout', tone: 'info', title: 'Ý nghĩa', x: 'Trường ứng suất này có σx thay đổi theo x, không phải ứng suất đều; điều kiện biên phải phù hợp với dạng φ. Ví dụ chỉ minh họa quy trình, không phải giải một bài toán biên hoàn chỉnh.' },
        ],
        result: 'εx = τ0x/E, εy = -ντ0x/E, γxy = -τ0y/G; nhất quán thỏa.',
      },
      {
        t: 'callout',
        tone: 'warn',
        title: 'Lỗi thường gặp',
        x: '(1) Áp điều kiện u cho cả cạnh mà chỉ có tải, hoặc ngược lại. (2) Dùng E cho biến dạng phẳng. (3) Quên đổi dấu τxy từ φ. (4) Không kiểm tra điều kiện biên sau khi tìm hằng số. (5) Coi φ là duy nhất; φ cộng hằng số/đạo hàm của hàm harmonic không đổi ứng suất, cần chọn quy ước.',
      },
      { t: 'exids', ids: ['ex-5-6', 'ex-5-7', 'ex-5-8', 'ex-5-9'] },
      { t: 'formulaIds', ids: ['airie-2d', 'plane-stress-hooke', 'plane-compatibility'] },
      { t: 'p', x: 'Tóm lại: φ là công cụ dựng ứng suất; điều kiện biên xác định hằng số; Hooke cho biến dạng; kiểm tra ba lớp (cân bằng, nhất quán, biên) là bắt buộc.' },
    ],
    formulaIds: ['airie-2d', 'plane-stress-hooke', 'plane-compatibility'],
    exerciseIds: ['ex-5-6', 'ex-5-7', 'ex-5-8', 'ex-5-9'],
    keyTakeaways: [
      'Quy trình: φ → σ → ε → điều kiện biên → kiểm tra.',
      'Điều kiện biên phải khớp loại (u hoặc t) và vị trí.',
      'φ không duy nhất; cộng hằng số/hàm harmonic không đổi σ.',
    ],
    references: [
      { author: 'BK Study Library', title: 'Lý thuyết đàn hồi — Chương 5: Bài toán phẳng trong hệ tọa độ Descartes (AS2011)', year: 2026, url: 'https://bk-study-library.github.io/hcmut-library/mon/ly-thuyet-dan-hoi/', kind: 'hcmut' },
      { author: 'S. Timoshenko, J. N. Goodier', title: 'Theory of Elasticity', year: 1970, locator: 'Ch. 5', kind: 'textbook' },
    ],
  },
];
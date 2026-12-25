(() => {
  const phepTinhEl = document.querySelector('.phep-tinh');
  const ketQuaEl = document.querySelector('.ket-qua');
  const banPhim = document.querySelector('.ban-phim');

  const nutNgoac = banPhim ? banPhim.querySelector('[data-hanh-dong="ngoac"]') : null;
  if (!phepTinhEl || !ketQuaEl || !banPhim) return;

  let bieuThuc = '';
  let daTinh = false;

  const TOAN_TU = ['+', '−', '×', '÷'];

  function tinh(chuoi) {
    const soMo = (chuoi.match(/\(/g) || []).length;
    const soDong = (chuoi.match(/\)/g) || []).length;
    chuoi += ')'.repeat(Math.max(0, soMo - soDong));

    const tokens = chuoi.match(/\d+\.?\d*|\.\d+|[+−×÷%()]/g);
    if (!tokens || tokens.join('') !== chuoi) throw new Error('Biểu thức sai');

    let i = 0;

    function congTru() {
      let v = nhanChia();
      while (tokens[i] === '+' || tokens[i] === '−') {
        const op = tokens[i++];
        const r = nhanChia();
        v = op === '+' ? v + r : v - r;
      }
      return v;
    }
    function nhanChia() {
      let v = dau();
      while (tokens[i] === '×' || tokens[i] === '÷') {
        const op = tokens[i++];
        const r = dau();
        if (op === '÷' && r === 0) throw new Error('Chia cho 0');
        v = op === '×' ? v * r : v / r;
      }
      return v;
    }
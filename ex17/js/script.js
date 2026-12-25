(() => {
    const form = document.getElementById("formDk");
    const hoten = document.getElementById("hoten");
    const email = document.getElementById("email");
    const matkhau = document.getElementById("matkhau");
    const xacnhan = document.getElementById("xacnhan");
    const thongBao = document.getElementById("tb-thanh-cong");

    if (!form || !hoten || !email || !matkhau || !xacnhan) return;

    const regexEmail =
        /^[A-Za-z0-9._%+-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

    const daCham = {
        hoten: false,
        email: false,
        matkhau: false,
        xacnhan: false,
    };
    let daGui = false;

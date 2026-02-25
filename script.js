document.addEventListener('DOMContentLoaded', () => {

    const amountSlider = document.getElementById('amount');
    const amountVal = document.getElementById('amount-val');
    const totalVal = document.getElementById('total-val');

    if (amountSlider && amountVal && totalVal) {
        amountSlider.addEventListener('input', (e) => {
            let val = parseInt(e.target.value);

            amountVal.innerText = `Rp ${val.toLocaleString('id-ID')}`;

            let total = val + (val * 0.05);
            totalVal.innerText = `Rp ${total.toLocaleString('id-ID')}`;
        });
    }
});

function applyNow() {
    const btn = document.querySelector('.btn-main');
    const originalText = btn.innerText;

    btn.innerText = "⏳ Memproses...";
    btn.disabled = true;

    setTimeout(() => {
        alert("🚀 Mantap! Pengajuan lo udah masuk. Tungguin kabar di WA dalam 5 menit!");
        btn.innerText = originalText;
        btn.disabled = false;
    }, 2000);
}
function openOrderModal(productName, productPrice) {
    document.getElementById('pName').value = productName || 'SALRAZ Streetwear Item';
    document.getElementById('pPrice').value = productPrice || 'Contact for price';
    document.getElementById('orderModal').style.display = 'flex';
}

function closeOrderModal() {
    document.getElementById('orderModal').style.display = 'none';
}

window.onclick = function(e) {
    const modal = document.getElementById('orderModal');
    if (e.target === modal) {
        closeOrderModal();
    }
}

function sendToWhatsApp(e) {
    e.preventDefault();

    const name = document.getElementById('cName').value;
    const phone = document.getElementById('cPhone').value;
    const address = document.getElementById('cAddress').value;
    const item = document.getElementById('pName').value;
    const price = document.getElementById('pPrice').value;
    const size = document.getElementById('pSize').value;

    // آرڈر کا میسج تیار کرنا
    const msg = `*NEW ORDER - SALRAZ WEBSITE*%0A%0A` +
                `*Item:* ${item}%0A` +
                `*Size:* ${size}%0A` +
                `*Price:* ${price}%0A` +
                `----------------------------%0A` +
                `*Customer:* ${name}%0A` +
                `*Phone:* ${phone}%0A` +
                `*Address:* ${address}`;

    // بغیر کسی خاص نمبر کے واٹس ایپ چیٹ کھولنا (یہ گاہک کو پوچھے گا کہ کس نمبر پر بھیجنا ہے یا آپ کے پاس ڈائریکٹ شیئرنگ دے گا)
    window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank');

    closeOrderModal();
}
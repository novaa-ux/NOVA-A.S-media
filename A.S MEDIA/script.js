// المتغيرات العالمية للاحتفاظ بالخدمة المحددة وسعرها
let currentService = "";
let currentPrice = "";

// 1. كود فتح وإغلاق النافذة المنبثقة (Popup) وحفظ معلومات الخدمة
function openPopup(serviceName, servicePrice) {
    currentService = serviceName;
    currentPrice = servicePrice;
    
    document.getElementById('contactPopup').style.display = 'block';
    document.getElementById('serviceName').innerText = serviceName;
    
    // إذا لم يكن هناك سعر محدد (مثل استفسار عام) نخفي السعر
    if (servicePrice === "") {
        document.getElementById('servicePrice').parentElement.style.display = 'none';
    } else {
        document.getElementById('servicePrice').parentElement.style.display = 'block';
        document.getElementById('servicePrice').innerText = servicePrice;
    }
}

function closePopup() {
    document.getElementById('contactPopup').style.display = 'none';
    // تفريغ الحقول للحماية
    document.getElementById('userName').value = "";
    document.getElementById('userDetails').value = "";
}

// إغلاق النافذة عند الضغط في أي مكان خارج الصندوق الرئيسي للـ Popup
window.onclick = function(event) {
    let popup = document.getElementById('contactPopup');
    if (event.target == popup) {
        closePopup();
    }
}

// 2. كود إرسال الطلب تلقائياً ومباشرة عبر رابط الواتساب للرقم المطلوب
function sendToWhatsApp() {
    let userName = document.getElementById('userName').value;
    let userDetails = document.getElementById('userDetails').value;
    
    // التحقق الفوري من إدخال اسم العميل
    if(userName.trim() === "") {
        alert("برجاء كتابة اسمك الكريم أولاً لنتمكن من تسجيل طلبك.");
        return;
    }

    // رقم واتساب الخاص بك والمطلب تعديله
    let phoneNumber = "201010916017"; 
    
    // بناء وتجهيز نص الرسالة التلقائي ومشاركتها فوراً
    let textMessage = `أهلاً أستاذ علاء،%0a%0aأنا العميل: ${userName}%0aأرغب في حجز خدمة: *${currentService}*%0a`;
    
    if(currentPrice !== "") {
        textMessage += `السعر المحدد في قائمة الخدمات: *${currentPrice}*%0a`;
    }
    
    if(userDetails.trim() !== "") {
        textMessage += `تفاصيل إضافية من العميل: ${userDetails}`;
    } else {
        textMessage += `لا توجد ملاحظات إضافية.`;
    }
    
    // فتح رابط واتساب المباشر لتبدأ المحادثة معك ومرفق بها نص الطلب منسوخ تلقائياً
    let whatsappURL = `https://wa.me/${phoneNumber}?text=${textMessage}`;
    window.open(whatsappURL, '_blank');
    
    // إغلاق نافذة التأكيد فوراً بعد التوجيه الناجح
    closePopup();
}

// 3. كود تأثير الحركة الفخم عند النزول بالصفحة (Scroll Reveal)
function reveal() {
    let reveals = document.querySelectorAll(".reveal");

    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = reveals[i].getBoundingClientRect().top;
        let elementVisible = 80; // المسافة المثالية لظهور العناصر بنعومة

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// تفعيل ميكانيكية الـ Reveal مع تحركات الماوس والتحميل الأولي
window.addEventListener("scroll", reveal);
document.addEventListener("DOMContentLoaded", reveal);
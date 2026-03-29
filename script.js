// 1. คลังข้อมูล "ประสาทสัมผัสและสุขภาพ" (Sensory & Health Data)
const foodDatabase = [
    {
        bgText: "SIGNATURE",
        color: "#1a0b2e", // โทนม่วงลึกลับ
        title: "Classic Wagyu Ribeye",
        price: "$85.00",
        desc: "สัมผัสความนุ่มละลายในปากของเนื้อวากิวพรีเมียมระดับ A5 ที่ย่างด้วยไฟอ่อนจนหอมกรุ่น เสิร์ฟพร้อมซอสไวน์แดงสูตรลับและทรัฟเฟิลบดเข้มข้น",
        nutri: { kcal: "540", protein: "42g", carbs: "12g", fat: "28g" }
    },
    {
        bgText: "ORGANIC",
        color: "#0b2e1a", // โทนเขียวธรรมชาติ
        title: "Garden Fresh Salad",
        price: "$32.00",
        desc: "ความสดกรอบจากฟาร์มออร์แกนิคที่ส่งตรงถึงโต๊ะคุณ คลุกเคล้าด้วยน้ำสลัดเลมอนบัลซามิกสูตรพิเศษ ให้รสชาติสดชื่นและเบาสบายในทุกคำ",
        nutri: { kcal: "180", protein: "8g", carbs: "24g", fat: "4g" }
    },
    {
        bgText: "TRUFFLE",
        color: "#2e1a0b", // โทนน้ำตาลอบอุ่น
        title: "Royal Truffle Burger",
        price: "$48.00",
        desc: "เบอร์เกอร์เนื้อแองกัสชิ้นโต ย่างจนฉ่ำวาว วางซ้อนด้วยชีสเชดด้าละลายเยิ้ม และซอสเห็ดทรัฟเฟิลดำที่ให้กลิ่นหอมเป็นเอกลักษณ์ไม่เหมือนใคร",
        nutri: { kcal: "820", protein: "38g", carbs: "45g", fat: "52g" }
    }
];

let currentIndex = 0;
let isAnimating = false;

// 2. ฟังก์ชันหลักในการเปลี่ยนประสบการณ์ (The Experience Swapper)
function changeMenu(index) {
    if (index === currentIndex || isAnimating) return;
    isAnimating = true;

    const data = foodDatabase[index];
    const plates = document.querySelectorAll('.plate');
    const navItems = document.querySelectorAll('.nav-item');
    
    // อัปเดตเมนู Active
    navItems.forEach(item => item.classList.remove('active'));
    navItems[index].classList.add('active');

    // --- A. แอนิเมชันฉากหลัง (Background Morphing) ---
    gsap.to('#bg-overlay', {
        background: `radial-gradient(circle at center, ${data.color} 0%, #000 100%)`,
        duration: 1.5,
        ease: "power2.inOut"
    });

    // --- B. แอนิเมชันจานอาหาร (The Curve Motion - ตามลูกศรที่คุณวาด) ---
    
    // จานปัจจุบัน: เหวี่ยงออกไปทางซ้ายล่าง (Exit Path)
    gsap.to(plates[currentIndex], {
        x: -600, 
        y: 400, 
        rotation: -90, 
        scale: 0.5, 
        opacity: 0, 
        duration: 1, 
        ease: "power2.in"
    });

    // จานใหม่: เหวี่ยงลงมาจากขวาบน (Entry Path)
    gsap.fromTo(plates[index], 
        { x: 600, y: -400, rotation: 90, scale: 0.5, opacity: 0 },
        { 
            x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, 
            duration: 1.2, 
            ease: "expo.out", 
            delay: 0.2,
            onComplete: () => { isAnimating = false; } 
        }
    );

    // --- C. แอนิเมชันข้อมูลประสาทสัมผัส (Content Transition) ---
    
    // ตัวหนังสือใหญ่พื้นหลัง
    gsap.to('#bg-text', {
        y: 100, opacity: 0, duration: 0.5,
        onComplete: () => {
            document.getElementById('bg-text').innerText = data.bgText;
            gsap.fromTo('#bg-text', { y: -100, opacity: 0 }, { y: 0, opacity: 0.02, duration: 1 });
        }
    });

    // กลุ่มข้อมูลเนื้อหา (Title, Price, Description, Nutrition)
    const textElements = ['.food-title', '#food-price', '.food-desc', '.nutrition-grid', '.chef-profile', '.cta-group'];
    
    gsap.to(textElements, {
        y: 20, opacity: 0, duration: 0.4, stagger: 0.05,
        onComplete: () => {
            // อัปเดตข้อมูลจริง
            document.getElementById('food-title').innerText = data.title;
            document.getElementById('food-price').innerText = data.price;
            document.getElementById('food-desc').innerText = data.desc;
            document.getElementById('kcal').innerText = data.nutri.kcal;
            document.getElementById('protein').innerText = data.nutri.protein;
            document.getElementById('carbs').innerText = data.nutri.carbs;
            document.getElementById('fat').innerText = data.nutri.fat;

            // แอนิเมชันปรากฏกลับมาแบบพรีเมียม (Staggered Entrance)
            gsap.fromTo(textElements, 
                { y: 30, opacity: 0 }, 
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.2)" }
            );
        }
    });

    currentIndex = index;
}

// 3. เริ่มต้นระบบ (Initialization)
window.addEventListener('DOMContentLoaded', () => {
    const plates = document.querySelectorAll('.plate');
    // ตั้งค่าเริ่มต้นให้จานแรก
    gsap.set(plates, { opacity: 0, x: 600, y: -400, rotation: 90 });
    gsap.to(plates[0], { opacity: 1, x: 0, y: 0, rotation: 0, duration: 1.5, ease: "expo.out" });
    
    // แอนิเมชันพื้นหลังตอนโหลดครั้งแรก
    gsap.from('.main-header', { y: -100, opacity: 0, duration: 1, ease: "power3.out", delay: 0.5 });
    gsap.from('.bottom-navigation', { y: 100, opacity: 0, duration: 1, ease: "power3.out", delay: 0.8 });
});
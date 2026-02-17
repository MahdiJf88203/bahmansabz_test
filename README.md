در قدم اول وارد آدرس(https://dummyjson.com/docs) شدم و داشبوردی که برای api باید استفاده کنم را بررسی کردم و مستندات آدرس سایت را مطالعه کردم
متوجه شدم که این api شامل 9 منبع اصلی هستش:
    Products — :محصولات با قابلیت جستجو، فیلتر بر اساس دسته‌بندی، مرتب‌سازی Users — :کاربران با اطلاعات کامل، پست‌ها، سبدخرید و todo های هر کاربر Carts — :سبدهای خرید 
    Posts — :پست‌ها با کامنت و تگ 
    Comments — :کامنت‌ها 
    Todos — :لیست کارها 
    :Recipes — دستورهای پخت 
    :Quotes — نقل‌قول‌ها 
    Auth — ل:اگین، توکن، تازه‌سازی توکن
Stack موردنیاز برای پیاده سازی:
    React + Vite
    React Query (برای مدیریت API calls و cache)
    React Router (ناوبری بین صفحات)
    Tailwind CSS (استایل‌دهی سریع)
    Recharts یا Chart.js (نمودارها)
    Axios یا Fetch native (HTTP calls)

داشبورد باید این بخش‌ها رو داشته باشه:
    صفحه اصلی (Overview): تعداد کل محصولات، کاربران، پست‌ها و توکن در کارت‌های خلاصه + چند نمودار کلی
    بخش Products: جدول محصولات با جستجو، فیلتر بر اساس category، مرتب‌سازی قیمت/رتبه، pagination
    بخش Users: لیست کاربران، کلیک روی هر کاربر → نمایش سبدخرید و todo های اون
    بخش Posts: لیست پست‌ها با کامنت‌هاشون، فیلتر بر اساس تگ
    بخش Auth: فرم ورود با username/password واقعی (از API)، نمایش profil کاربر لاگین شده

API Calls:
    // دریافت همه محصولات با pagination
    fetch('https://dummyjson.com/products?limit=10&skip=0')

    // جستجوی محصول
    fetch('https://dummyjson.com/products/search?q=phone')

    // فیلتر بر اساس دسته‌بندی
    fetch('https://dummyjson.com/products/category/smartphones')

    // لاگین
    fetch('https://dummyjson.com/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username: 'emilys', password: 'emilyspass' })
    })

    // دریافت منابع به عنوان کاربر لاگین‌شده
    fetch('https://dummyjson.com/auth/products', {
    headers: { 'Authorization': 'Bearer TOKEN' }
    })



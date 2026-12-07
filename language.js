(function() {
    const translations = {
        en: {
            'page-title-home': 'Item Tracker',
            'search-label': 'Enter your Facebook name or X username (include @):',
            'search-placeholder': 'Enter your Facebook name',
            'search-button': 'Search',
            'purchase-history': 'Order history',
            'history-title': 'View order history',
            'history-instructions': 'Enter the account name used to place the order.',
            'account-placeholder': 'Account name (e.g. Facebook name)',
            'cancel': 'Cancel',
            'view-history': 'View history',
            'admin-access': 'Admin access',
            'page-title-orders': 'Ordered Items',
            'orders-heading': 'Items ordered by',
            'back-home': 'Back to home',
            'page-title-history': 'Order History',
            'history-heading': 'Order history (delivered)',
            'page-title-tracking': 'Package Tracking',
            'tracking-heading': 'Package status',
            'tracking-number': 'Tracking number',
            'carrier': 'Carrier',
            'current-status': 'Current status',
            'copy-share-link': 'Copy share link',
            'share-facebook': 'Share on Facebook',
            'timeline': 'Timeline',
            'package-details': 'Package details',
            'notifications': 'Notifications',
            'email-placeholder': 'Email address for notifications',
            'subscribe': 'Subscribe',
            'search-history-local': 'Search history (this device)',
            'back': 'Back',
            'no-tracking-number': 'Tracking number not found. Return to the home page and enter a tracking number.',
            'unspecified': 'Not specified',
            'received-at': 'Received:',
            'pending-items': 'Items not yet received',
            'delivered-items': 'Delivered items',
            'history-entry-instructions': 'Open this page using the "Order history" button and enter the account name used to place the order.',
            'no-order-history': 'No order history found for',
            'no-items': 'No items found',
            'product-link': 'Product link',
            'copy-link': 'Copy link',
            'status': 'Status:',
            'received': 'Received',
            'received-confirm': 'Confirm that you have received this item?',
            'received-success': 'Confirmed. This item will be moved to your order history.',
            'copy-success': 'Link copied',
            'copy-share-success': 'Share link copied',
            'no-searches': 'No searches yet',
            'view': 'View',
            'email-required': 'Please enter an email address.',
            'subscribed': 'Subscribed to notifications (local demo).',
            'subscribe-history-required': 'Please enter an account name.',
            'history-not-found': 'No order history found.',
            'error-prefix': 'Error: ',
            'inbound': 'Received at facility',
            'in-transit': 'In transit',
            'at-warehouse': 'At warehouse',
            'out-for-delivery': 'Out for delivery',
            'delivered': 'Delivered',
            'delivery-estimate': 'Estimated delivery:',
            'address-hidden': 'Origin / destination: partially hidden for privacy',
            'share-status': 'Check package status',
            'awaiting-shipment': 'Awaiting shipment',
            'received-status': 'Received',
            'admin-ops-title': 'Manage orders (cancel / edit)',
            'choose-customer': 'Select a customer to manage',
            'filter-customer': 'Filter customers (type to search)',
            'cancel-selected': 'Cancel selected item',
            'edit-mode-enter': 'Enter edit mode',
            'edit-mode-exit': 'Exit edit mode',
            'back-admin': 'Back to add items',
            'confirm-cancel-title': 'Confirm cancellation',
            'confirm-cancel-body': 'Are you sure you want to cancel this item? This can be undone temporarily.',
            'confirm': 'Confirm',
            'undo-cancel': 'Undo cancellation',
            'no-customers': 'No customer data',
            'no-customer-orders': 'No items for this customer',
            'select-customer-required': 'Please select a customer first.',
            'select-order-required': 'Please select an item to cancel.',
            'order-not-found': 'Item not found.',
            'order-cancelled': 'Item cancelled',
            'order-restored': 'Item restored',
            'status-input-placeholder': 'Enter status',
            'edit': 'Edit',
            'status-saved': 'Status saved',
            'edit-saved': 'Changes saved',
            'edit-item-prompt': 'Edit item name:',
            'select-order-label': 'Select item',
            'page-title-admin': 'Add customer items (Admin)',
            'admin-add-title': 'Add items for a customer',
            'customer-name-placeholder': 'Customer name',
            'product-name-placeholder': 'Item name',
            'product-link-placeholder': 'Item link',
            'save-product': 'Save item',
            'back-ops': 'Open order management',
            'firebase-settings': 'Firebase settings',
            'saved-success': 'Saved successfully!',
            'save-error-prefix': 'Unable to save: ',
            'product-image-alt': 'Item preview'
        },
        th: {
            'page-title-home': 'ติดตามสินค้าให้เหมือนเจ้ากรรมนายเวร',
            'search-label': 'พิมพ์ชื่อ FB: - X:(ใส่@แอดด้วย): ',
            'search-placeholder': 'กรอกชื่อเฟสบุ๊ค',
            'search-button': 'ค้นหา',
            'purchase-history': 'ประวัติสั่งซื้อ',
            'history-title': 'ดูประวัติการสั่งซื้อ',
            'history-instructions': 'กรุณากรอกชื่อบัญชี/แอคที่ใช้สั่งซื้อด้วยครับ',
            'account-placeholder': 'ชื่อบัญชี (ตัวอย่าง: ชื่อเฟส)',
            'cancel': 'ยกเลิก',
            'view-history': 'ดูประวัติ',
            'admin-access': 'Admin access',
            'page-title-orders': 'รายการสินค้าที่สั่ง',
            'orders-heading': 'รายการสินค้าที่สั่งโดย',
            'back-home': 'กลับหน้าหลัก',
            'page-title-history': 'ประวัติการสั่งซื้อ - ประวัติพัสดุ',
            'history-heading': 'ประวัติการสั่งซื้อ (ได้รับแล้ว)',
            'page-title-tracking': 'ติดตามพัสดุ',
            'tracking-heading': 'สถานะพัสดุ',
            'tracking-number': 'หมายเลขติดตาม',
            'carrier': 'ผู้ให้บริการ',
            'current-status': 'สถานะปัจจุบัน',
            'copy-share-link': 'คัดลอกลิงก์แชร์',
            'share-facebook': 'แชร์ FB',
            'timeline': 'Timeline',
            'package-details': 'รายละเอียดพัสดุ',
            'notifications': 'การแจ้งเตือน',
            'email-placeholder': 'อีเมลสำหรับแจ้งเตือน',
            'subscribe': 'สมัคร',
            'search-history-local': 'ประวัติการค้นหา (เครื่องนี้)',
            'back': 'กลับ',
            'no-tracking-number': 'ไม่พบหมายเลขติดตาม กรุณากลับไปยังหน้าหลักแล้วกรอกหมายเลข',
            'unspecified': 'ไม่ระบุ',
            'received-at': 'ได้รับเมื่อ:',
            'pending-items': 'รายการที่ยังไม่ได้รับ',
            'delivered-items': 'รายการที่ได้รับแล้ว',
            'history-entry-instructions': 'กรุณาเข้าจากปุ่ม "ประวัติสั่งซื้อ" แล้วกรอกชื่อบัญชีที่ใช้สั่งซื้อเพื่อดูประวัติ',
            'no-order-history': 'ไม่พบประวัติการสั่งซื้อสำหรับ',
            'no-items': 'หว่ายยยยม่ายมี',
            'product-link': 'ลิ้งค์สินค้า',
            'copy-link': 'คัดลอกลิงก์',
            'status': 'สถานะ:',
            'received': 'ได้รับของแล้ว',
            'received-confirm': 'ยืนยันว่ารับของแล้วสำหรับรายการนี้?',
            'received-success': 'ยืนยันการรับของแล้ว รายการจะถูกย้ายไปยังประวัติการสั่งซื้อ',
            'copy-success': 'คัดลอกลิงก์เรียบร้อย',
            'copy-share-success': 'คัดลอกลิงก์แชร์เรียบร้อย',
            'no-searches': 'ยังไม่มีการค้นหา',
            'view': 'ดู',
            'email-required': 'กรุณากรอกอีเมล',
            'subscribed': 'สมัครรับแจ้งเตือนเรียบร้อย (ตัวอย่าง local)',
            'subscribe-history-required': 'กรุณากรอกชื่อบัญชี',
            'history-not-found': 'ไม่พบประวัติ',
            'error-prefix': 'เกิดข้อผิดพลาด: ',
            'inbound': 'รับเข้า',
            'in-transit': 'เคลื่อนย้าย',
            'at-warehouse': 'อยู่คลัง',
            'out-for-delivery': 'กำลังจัดส่ง',
            'delivered': 'ส่งมอบ',
            'delivery-estimate': 'วันที่คาดถึง:',
            'address-hidden': 'ที่อยู่ต้นทาง / ปลายทาง: (ซ่อนบางส่วนสำหรับสาธารณะ)',
            'share-status': 'เช็กสถานะพัสดุ',
            'awaiting-shipment': 'รอจัดส่ง',
            'received-status': 'ได้รับแล้ว',
            'admin-ops-title': 'แผงจัดการ (ยกเลิก / แก้ไข)',
            'choose-customer': 'เลือกชื่อลูกค้าที่ต้องการจัดการ',
            'filter-customer': 'กรองชื่อลูกค้า (พิมพ์เพื่อค้นหา)',
            'cancel-selected': 'ยกเลิกรายการที่เลือก',
            'edit-mode-enter': 'เข้าสู่โหมดแก้ไข',
            'edit-mode-exit': 'ออกจากโหมดแก้ไข',
            'back-admin': 'กลับไปหน้าเพิ่มสินค้า',
            'confirm-cancel-title': 'ยืนยันการยกเลิก',
            'confirm-cancel-body': 'คุณต้องการยกเลิกรายการนี้หรือไม่? การกระทำนี้สามารถย้อนกลับได้ชั่วคราว',
            'confirm': 'ยืนยัน',
            'undo-cancel': 'ยกเลิกการลบ',
            'no-customers': 'ไม่มีข้อมูลลูกค้า',
            'no-customer-orders': 'ไม่มีรายการสำหรับลูกค้าคนนี้',
            'select-customer-required': 'กรุณาเลือกชื่อลูกค้าก่อน',
            'select-order-required': 'กรุณาเลือกหนึ่งรายการเพื่อยกเลิก',
            'order-not-found': 'ไม่พบรายการ',
            'order-cancelled': 'ยกเลิกรายการเรียบร้อย',
            'order-restored': 'คืนค่ารายการเรียบร้อย',
            'status-input-placeholder': 'พิมพ์สถานะ',
            'edit': 'แก้ไข',
            'status-saved': 'บันทึกสถานะเรียบร้อย',
            'edit-saved': 'บันทึกการแก้ไขแล้ว',
            'edit-item-prompt': 'แก้ไขชื่อสินค้า:',
            'select-order-label': 'เลือกรายการ',
            'page-title-admin': 'เพิ่มข้อมูลสินค้า (Admin)',
            'admin-add-title': 'เพิ่มข้อมูลสินค้าของลูกค้า',
            'customer-name-placeholder': 'ชื่อลูกค้า',
            'product-name-placeholder': 'ชื่อสินค้า',
            'product-link-placeholder': 'ลิ้งค์สินค้า',
            'save-product': 'บันทึกสินค้า',
            'back-ops': 'ไปยังแผงจัดการ',
            'firebase-settings': '⚙️ ตั้งค่า Firebase',
            'saved-success': 'บันทึกข้อมูลสำเร็จ!',
            'save-error-prefix': 'เกิดข้อผิดพลาดในการบันทึก: ',
            'product-image-alt': 'ตัวอย่างสินค้า'
        }
    };

    let language = localStorage.getItem('siteLanguage') || 'th';
    if (!translations[language]) language = 'th';

    function translatePage() {
        document.documentElement.lang = language;
        document.querySelectorAll('[data-i18n]').forEach(function(element) {
            const value = translations[language][element.dataset.i18n];
            if (value !== undefined) element.textContent = value;
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(function(element) {
            const value = translations[language][element.dataset.i18nPlaceholder];
            if (value !== undefined) element.placeholder = value;
        });
        document.querySelectorAll('[data-i18n-title]').forEach(function(element) {
            const value = translations[language][element.dataset.i18nTitle];
            if (value !== undefined) element.title = value;
        });
        document.querySelectorAll('[data-i18n-alt]').forEach(function(element) {
            const value = translations[language][element.dataset.i18nAlt];
            if (value !== undefined) element.alt = value;
        });
        const titleKey = document.querySelector('title[data-i18n]');
        if (titleKey) document.title = translations[language][titleKey.dataset.i18n];
        const switcher = document.getElementById('languageToggle');
        if (switcher) {
            switcher.textContent = language === 'th' ? 'English' : 'ไทย';
            switcher.setAttribute('aria-label', language === 'th' ? 'Switch language to English' : 'เปลี่ยนภาษาเป็นไทย');
        }
    }

    window.t = function(key) {
        return translations[language][key] || translations.th[key] || key;
    };
    window.translateStatus = function(status) {
        if (status === translations.th['awaiting-shipment']) return translations[language]['awaiting-shipment'];
        if (status === translations.th['received-status']) return translations[language]['received-status'];
        return status;
    };
    window.siteLanguage = function() {
        return language;
    };
    document.addEventListener('DOMContentLoaded', function() {
        translatePage();
        const switcher = document.getElementById('languageToggle');
        if (switcher) {
            switcher.addEventListener('click', function() {
                language = language === 'th' ? 'en' : 'th';
                localStorage.setItem('siteLanguage', language);
                window.location.reload();
            });
        }
    });
})();

/* ==================================================================================================
 * 
 * TOÀN BỘ DƯỚI ĐÂY LÀ KHỞI TẠO DỮ LIỆU, DỮ LIỆU MẶC ĐỊNH
 * 
 * ===================================================================================================*/
const cars = {
  1: {
    name: "Honda Civic Type R",
    price: "720.000.000 VNĐ",
    image: "image/typer/typer_red.png",
    types: [
      { src: "image/typer/typer_red.png", color: "red", color_text: "Đỏ" },
      { src: "image/typer/typer_white.png", color: "white", color_text: "Trắng" },
      { src: "image/typer/typer_black.png", color: "gray", color_text: "Xám" },
      { src: "image/typer/typer_gray.png", color: "black", color_text: "Đen" },
      { src: "image/typer/typer_blue.png", color: "blue", color_text: "Xanh" }
    ],
    specs: [
      "Động cơ: 2.0L Turbo",
      "Công suất: 320 mã lực",
      "Tiêu thụ: 8.5L/100km",
      "Số chỗ: 4 chỗ",
      "Hộp số: Số sàn 6 cấp"
    ],
    features: [
      "Động cơ hiệu suất cao",
      "Hệ thống treo thể thao",
      "Phanh Brembo",
      "Chế độ lái Sport+",
      "Cản trước/sau thể thao"
    ]
  },
  2: {
    name: "Honda HR-V",
    price: "950.000.000 VNĐ",
    image: "image/hrv/hrv_red.png",
    types: [
      { src: "image/hrv/hrv_red.png", color: "red", color_text: "Đỏ" },
      { src: "image/hrv/hrv_black.png", color: "black", color_text: "Đen" },
      { src: "image/hrv/hrv_gray.png", color: "gray", color_text: "Xám" },
      { src: "image/hrv/hrv_white.png", color: "white", color_text: "Trắng" }
    ],
    specs: [
      "Động cơ: 1.5L Turbo",
      "Công suất: 180 mã lực",
      "Tiêu thụ: 6.8L/100km",
      "Số chỗ: 5 chỗ",
      "Hộp số: Tự động CVT"
    ],
    features: [
      "Thiết kế SUV đô thị",
      "Không gian linh hoạt",
      "Màn hình cảm ứng 8 inch",
      "Camera 360 độ",
      "Cửa sổ trời"
    ]
  },
  3: {
    name: "Honda Accord",
    price: "672.000.000 VNĐ",
    image: "image/accord/accord_black.png",
    types: [
      { src: "image/accord/accord_black.png", color: "black", color_text: "Đen" },
      { src: "image/accord/accord_gray.png", color: "gray", color_text: "Xám" },
      { src: "image/accord/accord_white.png", color: "white", color_text: "Trắng" }
    ],
    specs: [
      "Động cơ: 1.5L Turbo",
      "Công suất: 192 mã lực",
      "Tiêu thụ: 6.5L/100km",
      "Số chỗ: 5 chỗ",
      "Hộp số: Tự động CVT"
    ],
    features: [
      "Thiết kế sedan sang trọng",
      "Nội thất da cao cấp",
      "Màn hình 10.2 inch",
      "Hệ thống âm thanh 12 loa",
      "An toàn Honda Sensing"
    ]
  },
  4: {
    name: "Honda BR-V",
    price: "472.000.000 VNĐ",
    image: "image/brv/brv_black.png",
    types: [
      { src: "image/brv/brv_black.png", color: "black", color_text: "Đen" },
      { src: "image/brv/brv_gray.png", color: "gray", color_text: "Xám" },
      { src: "image/brv/brv_white.png", color: "white", color_text: "Trắng" },
      { src: "image/brv/brv_white_light.png", color: "light", color_text: "Trắng sáng" }
    ],
    specs: [
      "Động cơ: 1.5L i-VTEC",
      "Công suất: 119 mã lực",
      "Tiêu thụ: 6.4L/100km",
      "Số chỗ: 7 chỗ",
      "Hộp số: Số sàn 6 cấp"
    ],
    features: [
      "SUV 7 chỗ đa dụng",
      "Không gian rộng rãi",
      "Tiết kiệm nhiên liệu",
      "Camera lùi",
      "Màn hình cảm ứng 7 inch"
    ]
  },
  5: {
    name: "Honda CR-V",
    price: "499.000.000 VNĐ",
    image: "image/crv/crv_red.png",
    types: [
      { src: "image/crv/crv_red.png", color: "red", color_text: "Đỏ" },
      { src: "image/crv/crv_black.png", color: "black", color_text: "Đen" },
      { src: "image/crv/crv_gray.png", color: "gray", color_text: "Xám" },
      { src: "image/crv/crv_white.png", color: "white", color_text: "Trắng" },
      { src: "image/crv/crv_blue.png", color: "blue", color_text: "Xanh" }
    ],
    specs: [
      "Động cơ: 1.5L Turbo",
      "Công suất: 188 mã lực",
      "Tiêu thụ: 7.0L/100km",
      "Số chỗ: 5 chỗ",
      "Hộp số: Tự động CVT"
    ],
    features: [
      "SUV cỡ trung cao cấp",
      "Dẫn động cầu trước/4WD",
      "Cửa hậu điện",
      "Ghế chỉnh điện",
      "Honda Sensing"
    ]
  },
  6: {
    name: "Honda Civic",
    price: "901.000.000 VNĐ",
    image: "image/civic/civic_red.png",
    types: [
      { src: "image/civic/civic_red.png", color: "red", color_text: "Đỏ" },
      { src: "image/civic/civic_black.png", color: "black", color_text: "Đen" },
      { src: "image/civic/civic_gray.png", color: "gray", color_text: "Xám" },
      { src: "image/civic/civic_white.png", color: "white", color_text: "Trắng" },
      { src: "image/civic/civic_blue.png", color: "blue", color_text: "Xanh" }
    ],
    specs: [
      "Động cơ: 1.5L Turbo",
      "Công suất: 182 mã lực",
      "Tiêu thụ: 6.2L/100km",
      "Số chỗ: 5 chỗ",
      "Hộp số: Tự động CVT"
    ],
    features: [
      "Thiết kế thể thao",
      "Đèn LED full LED",
      "Màn hình 9 inch",
      "Wireless CarPlay",
      "Honda Sensing"
    ]
  },
  7: {
    name: "Honda City",
    price: "621.000.000 VNĐ",
    image: "image/city/city_red.png",
    types: [
      { src: "image/city/city_red.png", color: "red", color_text: "Đỏ" },
      { src: "image/city/city_black.png", color: "black", color_text: "Đen" },
      { src: "image/city/city_gray.png", color: "gray", color_text: "Xám" },
      { src: "image/city/city_white.png", color: "white", color_text: "Trắng" },
      { src: "image/city/city_titan.png", color: "titan", color_text: "Titan" },
      { src: "image/city/city_blue.png", color: "blue", color_text: "Xanh" }
    ],
    specs: [
      "Động cơ: 1.5L i-VTEC",
      "Công suất: 119 mã lực",
      "Tiêu thụ: 5.8L/100km",
      "Số chỗ: 5 chỗ",
      "Hộp số: Tự động CVT"
    ],
    features: [
      "Sedan hạng B",
      "Tiết kiệm nhiên liệu",
      "Màn hình 8 inch",
      "Camera lùi",
      "Lazada âm thanh 8 loa"
    ]
  }
};

const phuTungData = [
  { code: "ACCORD-NEPCODEN", name: "[ACCORD] Nẹp bước chân có đèn", price: "5.351.500 VNĐ", description: "Phụ tùng của xe Accord", image: "image/phukien/accord-nepcoden.jpg" },
  { code: "ACCORD-THAMTRAISAN", name: "[ACCORD] Thảm trải sàn", price: "1.699.500 VNĐ", description: "Phụ tùng của xe Accord", image: "image/phukien/accord-thamtraisan.jpg" },
  { code: "ACCORD-TRAICOP", name: "[ACCORD] Trải cốp", price: "1.191.300 VNĐ", description: "Phụ tùng của xe Accord", image: "image/phukien/accord-traicop.jpg" },
  { code: "ACCORD-VIENCHEMUA", name: "[ACCORD] Viền che mưa", price: "3.767.500 VNĐ", description: "Phụ tùng của xe Accord", image: "image/phukien/accord-vienchemua.jpg" },
  { code: "BRV-PT1", name: "[BR-V] Chụp ống xả mạ chrome", price: "480.480 VNĐ", description: "Phụ tùng của xe Br-V", image: "image/phukien/brv-chupong.jpg" },
  { code: "BRV-PT2", name: "[BR-V] Nẹp bước chân không đèn", price: "534.600 VNĐ", description: "Phụ tùng của xe Br-V", image: "image/phukien/brv-nep.jpg" },
  { code: "BRV-PT3", name: "[BR-V] Tấm bảo vệ", price: "843.480 VNĐ", description: "Phụ tùng của xe Br-V", image: "image/phukien/brv-tambaove.jpg" },
  { code: "BRV-PT4", name: "[BR-V] Thảm", price: "968.880 VNĐ", description: "Phụ tùng của xe Br-V", image: "image/phukien/brv-tham.jpg" },
  { code: "BRV-PT5", name: "[BR-V] Trải cốp", price: "987.360 VNĐ", description: "Phụ tùng của xe Br-V", image: "image/phukien/brv-traicop.jpg" },
  { code: "BRV-PT6", name: "[BR-V] Viền che mưa", price: "2.511.960 VNĐ", description: "Phụ tùng của xe Br-V", image: "image/phukien/brv-vienchemua.jpg" },
  { code: "CITY-BATTRUMXE", name: "[CITY] Bạt trùm xe", price: "1.885.000 VNĐ", description: "Phụ tùng của xe City", image: "image/phukien/city-battrumxe.jpg" },
  { code: "CITY-NEPCODEN", name: "[CITY] Nẹp bước chân có đèn", price: "4.228.000 VNĐ", description: "Phụ tùng của xe City", image: "image/phukien/city-nepcoden.jpg" },
  { code: "CITY-THAM", name: "[CITY] Thảm trải sàn", price: "770.000 VNĐ", description: "Phụ tùng của xe City", image: "image/phukien/city-tham.jpg" },
  { code: "CITY-THAMDATHOITIET", name: "[CITY] Thảm da thời tiết", price: "1.165.560 VNĐ", description: "Phụ tùng của xe City", image: "image/phukien/city-thamdathoitiet.jpg" },
  { code: "CITY-TRAICOP", name: "[CITY] Trải cốp", price: "1.013.000 VNĐ", description: "Phụ tùng của xe City", image: "image/phukien/city-traicop.jpg" },
  { code: "CITY-VIENCHEMUA", name: "[CITY] Viền che mưa", price: "1.671.000 VNĐ", description: "Phụ tùng của xe City", image: "image/phukien/city-vienchemua.jpg" },
  { code: "CIVIC-BATTRUMXE", name: "[CIVIC] Bạt trùm xe", price: "1.562.000 VNĐ", description: "Phụ tùng của xe Civic", image: "image/phukien/civic-battrumxe.png" },
  { code: "CIVIC-CHUPONGXAMA", name: "[CIVIC] Chụp ống xả mạ chrome", price: "1.636.250 VNĐ", description: "Phụ tùng của xe Civic", image: "image/phukien/civic-chupongxama.jpg" },
  { code: "CIVIC-NEP", name: "[CIVIC] Nẹp bước chân không đèn", price: "677.875.000 VNĐ", description: "Phụ tùng của xe Civic", image: "image/phukien/civic-nep.jpg" },
  { code: "CIVIC-NEPCODEN", name: "[CIVIC] Nẹp bước chân có đèn", price: "5.581.125 VNĐ", description: "Phụ tùng của xe Civic", image: "image/phukien/civic-nepcoden.jpg" },
  { code: "CIVIC-TRAICOP", name: "[CIVIC] Trải cốp", price: "1.314.500 VNĐ", description: "Phụ tùng của xe Civic", image: "image/phukien/civic-traicop.jpg" },
  { code: "CIVIC-VIENCHEMUA", name: "[CIVIC] Viền che mưa", price: "5.424.375 VNĐ", description: "Phụ tùng của xe Civic", image: "image/phukien/civic-vienchemua.jpg" },
  { code: "CRV-BATTRUMXE", name: "[CR-V] Bạt trùm xe", price: "2.178.000 VNĐ", description: "Phụ tùng của xe Cr-V", image: "image/phukien/crv-battrumxe.jpg" },
  { code: "CRV-NEP", name: "[CR-V] Nẹp bước chân không đèn", price: "947.760 VNĐ", description: "Phụ tùng của xe Cr-V", image: "image/phukien/crv-nep.jpg" },
  { code: "CRV-NEPCODEN", name: "[CR-V] Nẹp bước chân có đèn", price: "5.203.440 VNĐ", description: "Phụ tùng của xe Cr-V", image: "image/phukien/crv-nepcoden.jpg" },
  { code: "CRV-PHIMDAN", name: "[CR-V] Phim dán bảo vệ tay nắm cửa", price: "316.800 VNĐ", description: "Phụ tùng của xe Cr-V", image: "image/phukien/crv-phimdan.jpg" },
  { code: "CRV-TAMBVTAYNAMCUA", name: "[CR-V] Tấm bảo vệ tay nắm cửa (mạ chrome)", price: "1.263.240 VNĐ", description: "Phụ tùng của xe Cr-V", image: "image/phukien/crv-tambvtaynamcua.jpg" },
  { code: "CRV-THAM2R", name: "[CR-V] Thảm trải sàn (2 row)", price: "957.000 VNĐ", description: "Phụ tùng của xe Cr-V", image: "image/phukien/crv-tham-2row.jpg" },
  { code: "CRV-THAM3R", name: "[CR-V] Thảm trải sàn (3 row)", price: "1.103.520 VNĐ", description: "Phụ tùng của xe Cr-V", image: "image/phukien/crv-tham-3row.jpg" },
  { code: "CRV-THAMDATT2R", name: "[CR-V] Thảm đa thời tiết (2 row)", price: "1.325.280 VNĐ", description: "Phụ tùng của xe Cr-V", image: "image/phukien/crv-thamdathoitiet-2row.jpg" },
  { code: "CRV-THAMDATT3R", name: "[CR-V] Thảm đa thời tiết (3 row)", price: "1.580.040 VNĐ", description: "Phụ tùng của xe Cr-V", image: "image/phukien/crv-thamdathoitiet-3row.jpg" },
  { code: "CRV-TRAICOP2R", name: "[CR-V] Trải cốp (2 row)", price: "957.000 VNĐ", description: "Phụ tùng của xe Cr-V", image: "image/phukien/crv-traicop-2row.jpg" },
  { code: "CRV-TRAICOP3R", name: "[CR-V] Trải cốp (3 row)", price: "1.103.520 VNĐ", description: "Phụ tùng của xe Cr-V", image: "image/phukien/crv-traicop-3row.jpg" },
  { code: "CRV-VIENCHEMUA", name: "[CR-V] Viền che mưa", price: "4.432.560 VNĐ", description: "Phụ tùng của xe Cr-V", image: "image/phukien/crv-vienchemua.jpg" },
  { code: "HRV-NEP", name: "[HR-V] Nẹp bước chân không đèn", price: "721.600 VNĐ", description: "Phụ tùng của xe Hr-V", image: "image/phukien/hrv-nep.jpg" },
  { code: "HRV-BATTRUMXE", name: "[HR-V] Bạt trùm xe", price: "1.809.500 VNĐ", description: "Phụ tùng của xe Hr-V", image: "image/phukien/hrv-battrumxe.png" },
  { code: "HRV-NEPCODEN", name: "[HR-V] Nẹp bước chân có đèn", price: "4.093.100 VNĐ", description: "Phụ tùng của xe Hr-V", image: "image/phukien/hrv-nepcoden.jpg" },
  { code: "HRV-TAMBVTAYNAMCUA", name: "[HR-V] Tấm bảo vệ tay nắm cửa", price: "1.309.000 VNĐ", description: "Phụ tùng của xe Hr-V", image: "image/phukien/hrv-tambvtaynamcua.jpg" },
  { code: "HRV-THAM", name: "[HR-V] Thảm trải sàn", price: "1.127.500 VNĐ", description: "Phụ tùng của xe Hr-V", image: "image/phukien/hrv-tham.png" },
  { code: "HRV-TRAICOP", name: "[HR-V] Trải cốp", price: "1.196.800 VNĐ", description: "Phụ tùng của xe Hr-V", image: "image/phukien/hrv-traicop.png" },
  { code: "HRV-VIENCHEMUA", name: "[HR-V] Viền che mưa", price: "1.196.200 VNĐ", description: "Phụ tùng của xe Hr-V", image: "image/phukien/hrv-vienchemua.jpg" },
  { code: "VALOP", name: "Vá lốp khẩn cấp", price: "682.000 VNĐ", description: "Vá lốp khẩn cấp", image: "image/phukien/valop.png" },
  { code: "XEDAP", name: "Xe đạp Modulo", price: "9.350.000 VNĐ", description: "Xe đạp Modulo", image: "image/phukien/xedap-modulo.jpg" }
];

const phuKienData = [
  { code: "ACQUY", name: "Ắc quy", price: "1.328.000 VNĐ", description: "Phụ kiện ắc quy", image: "image/phutung/acquy.jpg" },
  { code: "BOMAPHANH", name: "Bộ má phanh", price: "1.444.000 VNĐ", description: "Phụ kiện bộ má phanh", image: "image/phutung/bomaphanh.png" },
  { code: "BUGI", name: "Bugi", price: "331.000 VNĐ", description: "Phụ kiện bugi", image: "image/phutung/bugi.png" },
  { code: "LOCDAU", name: "Lọc dầu", price: "281.000 VNĐ", description: "Phụ kiện lọc dầu", image: "image/phutung/locdau.png" },
  { code: "LOCGIODONGCO", name: "Lọc gió động cơ", price: "351.000 VNĐ", description: "Phụ kiện lọc gió động cơ", image: "image/phutung/locgiodongco.png" },
  { code: "LOCKHONGKHI", name: "Lọc không khí chống Virus & bụi PM 2.5", description: "Phụ kiện lọc không khí", price: "690.000 VNĐ", image: "image/phutung/lockhongkhi.png" },
  { code: "LOP", name: "Lốp", price: "648.000 VNĐ", description: "Phụ kiện lốp", image: "image/phutung/lop.png" }
];

const dauNhonData = [
  { code: "ATF", name: "Dầu hộp số tự động (ATF)", price: "168.000 VNĐ", description: "Dầu hộp số tự động (ATF)", image: "image/daunhon/atf.png" },
  { code: "CVTF", name: "Dầu hộp số Honda 13 (CVTF)", price: "297.000 VNĐ", description: "Dầu hộp số Honda 13 (CVTF)", image: "image/daunhon/cvtf.png" },
  { code: "MTF", name: "Dầu hộp số sàn (MTF)", price: "127.000 VNĐ", description: "Dầu hộp số sàn (MTF)", image: "image/daunhon/mtf.png" },
  { code: "PSF", name: "Dầu trợ lực lái (PSF)", price: "121.000 VNĐ", description: "Dầu trợ lực lái (PSF)", image: "image/daunhon/PSF.png" },
  { code: "HULSP", name: "Dầu nhờn Honda Ultra Leo SP OW-20", price: "174.000 VNĐ", description: "Dầu nhờn Honda Ultra Leo SP OW-20", image: "image/daunhon/HondaUltraLeoSP.png" },
  { code: "SN5W", name: "Dầu phuy SN 5W - 30 (200L)", price: "149.000 VNĐ", description: "Dầu phuy SN 5W - 30 (200L)", image: "image/daunhon/SN5W-30.png" }
]

/* ==================================================================================================
 * BIẾN TOÀN CỤC & INIT
 * ===================================================================================================*/

let currentCars, currentPhuTungData, currentPhuKienData, currentDauNhonData;
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let allProducts = {}; // DỮ LIỆU ĐÃ HỢP NHẤT
let adminUsers = [];
let filteredData = {};

// Biến toàn cục cho admin
let adminProductTypes = {}; // Dùng cho trang admin
let phieuNhapHang = []; // DỮ LIỆU MỚI CHO PHIẾU NHẬP HÀNG
let currentPhieuNhapProducts = []; // Tạm thời cho modal
let currentCarTypesList = [];
let profitMargins = {}; // DỮ LIỆU MỚI CHO TỈ LỆ LỢI NHUẬN

let reasonModalResolver = null;

const carIdToCategory = { 1: "civic-type-r", 2: "hr-v", 3: "accord", 4: "br-v", 5: "cr-v", 6: "civic", 7: "city" };

function initializeData() {
  let appData = JSON.parse(localStorage.getItem("appData"));

  if (!appData || !appData.cars || Object.keys(appData.cars).length === 0) {
    console.log("Resetting appData... Data was missing or corrupt.");
    appData = {
      cars: cars,
      phuTungData: phuTungData,
      phuKienData: phuKienData,
      dauNhonData: dauNhonData
    };
    localStorage.setItem("appData", JSON.stringify(appData));
    localStorage.removeItem('productTypes');
    localStorage.removeItem('allProducts'); // XÓA allProducts để khởi tạo lại
  }

  // Cập nhật biến toàn cục
  currentCars = appData.cars;
  currentPhuTungData = appData.phuTungData;
  currentPhuKienData = appData.phuKienData;
  currentDauNhonData = appData.dauNhonData;

  // Khởi tạo các dữ liệu phụ trợ
  initializeProductTypesData();
  initializeAllProductsData(); // LUÔN KHỞI TẠO ALLPRODUCTS

  // Tải dữ liệu phiếu nhập hàng
  let storedPhieuNhap = JSON.parse(localStorage.getItem("phieuNhapHang"));

  // Nếu trong localStorage không có phiếu nhập nào,
  // thì nạp phiếu nhập mặc định (đã tạo ở trên) vào localStorage.
  if (!storedPhieuNhap || storedPhieuNhap.length === 0) {
    console.log("Initializing default phieuNhapHang from constant...");
    // Dùng JSON.parse(JSON.stringify(...)) để tạo một bản sao sâu (deep copy)
    phieuNhapHang = JSON.parse(JSON.stringify(defaultPhieuNhapHang));
    localStorage.setItem("phieuNhapHang", JSON.stringify(phieuNhapHang));
  } else {
    // Nếu có rồi thì dùng dữ liệu từ localStorage
    phieuNhapHang = storedPhieuNhap;
  }

  // Tải dữ liệu lợi nhuận
  profitMargins = JSON.parse(localStorage.getItem('profitMargins')) || { byType: {}, byProduct: {} };
}

function initializeProductTypesData() {
  let defaultProductTypes = JSON.parse(localStorage.getItem('productTypes'));

  if (!defaultProductTypes || Object.keys(defaultProductTypes).length === 0) {
    console.log("Initializing default product types...");
    defaultProductTypes = {
      "xe-hoi": { id: "xe-hoi", name: "Xe Ô tô Honda", description: "Các dòng xe ô tô Honda chính hãng", categories: ["civic-type-r", "hr-v", "accord", "br-v", "cr-v", "civic", "city"], active: true },
      "phu-tung": { id: "phu-tung", name: "Phụ tùng", description: "Các loại phụ tùng thay thế chính hãng Honda", categories: ["accord", "br-v", "city", "civic", "cr-v", "hr-v", "khac"], active: true },
      "phu-kien": { id: "phu-kien", name: "Phụ kiện", description: "Phụ kiện và linh kiện thay thế", categories: ["ắc-quy", "phanh", "bugi", "lọc", "lốp"], active: true },
      "dau-nhon": { id: "dau-nhon", name: "Dầu nhờn & Hóa chất", description: "Dầu nhớt và các loại hóa chất bảo dưỡng", categories: ["dau-hop-so", "dau-dong-co", "dau-tro-luc"], active: true }
    };
  }

  // LUÔN LUÔN CẬP NHẬT SỐ LƯỢNG (count)
  if (defaultProductTypes["xe-hoi"]) defaultProductTypes["xe-hoi"].productCount = Object.keys(currentCars).length;
  if (defaultProductTypes["phu-tung"]) defaultProductTypes["phu-tung"].productCount = currentPhuTungData.length;
  if (defaultProductTypes["phu-kien"]) defaultProductTypes["phu-kien"].productCount = currentPhuKienData.length;
  if (defaultProductTypes["dau-nhon"]) defaultProductTypes["dau-nhon"].productCount = currentDauNhonData.length;

  localStorage.setItem('productTypes', JSON.stringify(defaultProductTypes));
}

// Hàm giả định lấy category cho phụ tùng
function getPhuTungCategory(name) {
  const lowerName = name.toLowerCase();
  if (lowerName.includes("[accord]")) return "accord";
  if (lowerName.includes("[br-v]")) return "br-v";
  if (lowerName.includes("[city]")) return "city";
  if (lowerName.includes("[civic]")) return "civic";
  if (lowerName.includes("[cr-v]")) return "cr-v";
  if (lowerName.includes("[hr-v]")) return "hr-v";
  return "khac";
}

// Hàm giả định lấy category cho phụ kiện
function getPhuKienCategory(name) {
  const lowerName = name.toLowerCase();
  if (lowerName.includes("ắc quy")) return "ắc-quy";
  if (lowerName.includes("phanh")) return "phanh";
  if (lowerName.includes("bugi")) return "bugi";
  if (lowerName.includes("lọc")) return "lọc";
  if (lowerName.includes("lốp")) return "lốp";
  return "lọc";
}

// Hàm giả định lấy category cho dầu nhờn
function getDauNhonCategory(name) {
  const lowerName = name.toLowerCase();
  if (lowerName.includes("hộp số")) return "dau-hop-so";
  if (lowerName.includes("trợ lực")) return "dau-tro-luc";
  return "dau-dong-co";
}

// KHỞI TẠO ALLPRODUCTS - NGUỒN DỮ LIỆU TỔNG HỢP
function initializeAllProductsData() {
  // Chỉ chạy nếu allProducts chưa được khởi tạo TỪ localStorage
  let storedProducts = JSON.parse(localStorage.getItem('allProducts'));
  if (storedProducts && Object.keys(storedProducts).length > 0) {
    allProducts = storedProducts;
    console.log('Loaded allProducts from localStorage.');
    return;
  }

  console.log('Initializing allProducts from default data...');
  const allProductsTemp = {};

  // Thêm xe hơi
  Object.keys(currentCars).forEach(key => {
    const car = currentCars[key];
    const category = carIdToCategory[key];
    const productId = `car${key}`; // ID của xe, vd: car1

    allProductsTemp[productId] = {
      id: productId, // ID duy nhất
      code: key, // Mã gốc (1, 2, 3...)
      name: car.name,
      price: car.price,
      image: car.image,
      description: (car.specs || []).join('\n'), // Dùng specs làm mô tả
      type: "xe-hoi",
      category: category,
      active: true,
      originalData: car // Giữ lại data gốc để sửa
    };
  });

  // Thêm phụ tùng, phụ kiện, dầu nhờn
  const productSources = [
    { data: currentPhuTungData, type: "phu-tung", getCat: getPhuTungCategory },
    { data: currentPhuKienData, type: "phu-kien", getCat: getPhuKienCategory },
    { data: currentDauNhonData, type: "dau-nhon", getCat: getDauNhonCategory }
  ];

  productSources.forEach(({ data, type, getCat }) => {
    data.forEach((product) => {
      const productId = product.code; // Dùng code làm ID duy nhất
      allProductsTemp[productId] = {
        id: productId,
        code: product.code, // Mã gốc
        name: product.name,
        price: product.price,
        image: product.image,
        description: product.description || product.name,
        type: type,
        category: getCat(product.name),
        active: true,
        originalData: product
      };
    });
  });

  localStorage.setItem('allProducts', JSON.stringify(allProductsTemp));
  allProducts = allProductsTemp;
}

// HÀM CHỈNH TIẾNG VIỆT
function setVietnameseValidationMessages() {
  const inputs = document.querySelectorAll('input, select, textarea');

  inputs.forEach(input => {

    // 1. Xử lý khi phần tử KHÔNG HỢP LỆ (hiển thị lỗi)
    input.addEventListener('invalid', function (event) {
      // Không cần event.preventDefault(), cứ để trình duyệt xử lý việc hiển thị bong bóng.
      // Chúng ta chỉ cần thay đổi nội dung của nó.

      const validity = input.validity;
      let message = '';

      if (validity.valueMissing) {
        // Lỗi 'required' (bỏ trống)
        message = (input.tagName === 'SELECT')
          ? 'Vui lòng chọn một mục trong danh sách.'
          : 'Vui lòng điền vào trường này.';
      }
      else if (validity.typeMismatch) {
        // Lỗi type="email", type="url", v.v.
        if (input.type === 'email') {
          message = 'Vui lòng nhập một địa chỉ email hợp lệ (ví dụ: user@gmail.com).';
        } else {
          message = 'Vui lòng nhập đúng định dạng yêu cầu.';
        }
      }
      else if (validity.patternMismatch) {
        // Lỗi 'pattern' (không khớp mẫu)
        // Ưu tiên dùng 'title' của input vì bạn đã viết sẵn bằng tiếng Việt
        message = input.title || 'Giá trị không khớp với định dạng yêu cầu.';
      }
      else if (validity.tooShort) {
        // Lỗi 'minlength'
        message = `Vui lòng nhập ít nhất ${input.minLength} ký tự.`;
      }
      else if (validity.rangeUnderflow) {
        // Lỗi 'min' (cho type="number")
        message = `Giá trị phải lớn hơn hoặc bằng ${input.min}.`;
      }
      // Bạn có thể thêm các trường hợp khác như tooLong, rangeOverflow...

      // Ghi đè thông báo lỗi
      if (message) {
        input.setCustomValidity(message);
      }
    });

    // 2. Xử lý khi người dùng NHẬP (xóa lỗi)
    const handleInput = () => {
      // Xóa thông báo lỗi tùy chỉnh khi người dùng bắt đầu sửa
      // Điều này là bắt buộc để trình duyệt cho phép submit lại
      input.setCustomValidity('');
    };

    input.addEventListener('input', handleInput);

    // <select> không dùng sự kiện 'input', chúng ta dùng 'change'
    if (input.tagName === 'SELECT') {
      input.addEventListener('change', handleInput);
    }
  });
}

// KHI LOAD TRANG
document.addEventListener("DOMContentLoaded", function () {
  initializeData();
  setVietnameseValidationMessages();

  // ============= CÁC HÀM CHẠY TRÊN MAIN ==============
  if (document.getElementById('cartTable')) {
    renderCart();
    updateCartCount();
  }
  if (document.querySelector('.sliders')) sliderImage();
  if (document.getElementById('productList')) createCar();
  if (document.getElementById('products')) initB2Slider();
  if (document.querySelector('.b6')) setupTabsAndFilters();
  if (document.getElementById('loginLink')) initUserInfor();

  const tabDropdown = document.getElementById('tabDropdown');
  if (tabDropdown) {
    tabDropdown.addEventListener('change', function () {
      const selectedTab = this.value;

      // Ẩn tất cả các tab content
      document.querySelectorAll('.b6 .tab-content').forEach(c => c.classList.remove('active'));

      // Hiển thị tab content được chọn
      const selectedContent = document.getElementById(selectedTab);
      if (selectedContent) {
        selectedContent.classList.add('active');
      }

      resetFilters(); // Reset filter khi chuyển tab
    });
  }

  // ============ HÀM CHẠY TRANG ADMIN ================
  if (document.getElementById('adminC')) {
    initAdminPages();
    if (document.getElementById('formdangnhap')) {
      document.getElementById('formdangnhap').onsubmit = loginAdmin;
    }
  }
});

// Biến timer cho thông báo toàn cục
let globalToastTimer;

/**
 * Hiển thị thông báo toast toàn cục. Tự động tạo phần tử toast nếu chưa có.
 * message - Nội dung thông báo.
 * true = đỏ (lỗi), false = xanh (thành công).
 */
function showGlobalToast(message, isError = false) {
  // 1. Tìm hoặc tạo phần tử toast
  let toast = document.getElementById("globalToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "globalToast";
    document.body.appendChild(toast);

    const style = document.createElement("style");
    style.innerHTML = `
      #globalToast {
        visibility: hidden;
        min-width: 250px;
        background-color: #333;
        color: #fff;
        text-align: center;
        border-radius: 5px;
        padding: 16px;
        position: fixed;
        z-index: 1000000;
        left: 50%;
        transform: translateX(-50%);
        bottom: 30px;
        font-size: 17px;
        opacity: 0;
        transition: opacity 0.5s, visibility 0.5s, bottom 0.5s;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        font-family: Arial, sans-serif; /* Thêm font-family */
      }
      #globalToast.show {
        visibility: visible;
        opacity: 1;
        bottom: 50px;
      }
      #globalToast.error {
        background-color: #D32F2F; /* Màu đỏ cho lỗi */
      }
      #globalToast.success {
        background-color: #4CAF50; /* Màu xanh cho thành công */
      }
    `;
    document.head.appendChild(style);
  }

  // 2. Đặt nội dung và class
  toast.textContent = message.replace(/\n/g, ' '); // Xóa xuống dòng

  // Thêm/xóa class lỗi/thành công
  toast.classList.remove("error", "success");
  toast.classList.add(isError ? "error" : "success");

  // 3. Hiển thị
  toast.classList.add("show");

  // 4. Xóa timer cũ (nếu có)
  if (globalToastTimer) {
    clearTimeout(globalToastTimer);
  }

  // 5. Tự động ẩn
  globalToastTimer = setTimeout(function () {
    toast.classList.remove("show");
    globalToastTimer = null;
  }, 3000);
}

// Biến toàn cục cho modal xác nhận
let confirmDivResolver = null;

/**
 *
 * Trả về một Promise giải quyết thành true (OK) hoặc false (Hủy).
 * message - Câu hỏi xác nhận.
 * [title="Xác nhận"] - Tiêu đề của modal.
 */
function showConfirmModal(message, title = "XÁC NHẬN") {
  const modal = document.getElementById("confirmDivModal");
  const titleEl = document.getElementById("confirmDivTitle");
  const msgEl = document.getElementById("confirmDivMessage");
  const okBtn = document.getElementById("confirmDivOkBtn");
  const cancelBtn = document.getElementById("confirmDivCancelBtn");

  if (!modal || !titleEl || !msgEl || !okBtn || !cancelBtn) {
    console.error("Không tìm thấy các thành phần của Confirm Modal!");
    return Promise.resolve(false); // Tự động "Hủy" nếu modal lỗi
  }

  // 1. Đặt nội dung
  titleEl.innerText = title;
  msgEl.innerHTML = message.replace(/\n/g, '<br>'); // Hỗ trợ xuống dòng

  // 2. Hiển thị modal
  modal.style.display = "flex";

  // 3. Trả về Promise
  return new Promise((resolve) => {
    // Lưu resolver để các hàm nút có thể gọi
    confirmDivResolver = resolve;

    // 4. Gán sự kiện (chỉ gán 1 lần bằng cách .onclick)
    okBtn.onclick = () => {
      modal.style.display = "none";
      if (confirmDivResolver) {
        confirmDivResolver(true); // OK
      }
    };

    cancelBtn.onclick = () => {
      modal.style.display = "none";
      if (confirmDivResolver) {
        confirmDivResolver(false); // Hủy
      }
    };
  });
}


























































/* ==================================================================================================
 *
 * TOÀN BỘ DƯỚI ĐÂY CHẠY Ở TRANG KHÁCH HÀNG
 *
 * ===================================================================================================*/

function scrollToHeader() { document.getElementById("targetHeader").scrollIntoView({ behavior: "smooth", block: "end" }); }
function scrollToDiscount() { document.getElementById("targetDiscount").scrollIntoView({ behavior: "smooth", block: "end" }); }
function scrollToInfor() { document.getElementById("targetIF").scrollIntoView({ behavior: "smooth", block: "end" }); }
function scrollToProduct() { document.getElementById("targetProduct").scrollIntoView({ behavior: "smooth", block: "end" }); }
function scrollToContact() { document.getElementById("targetContact").scrollIntoView({ behavior: "smooth", block: "end" }); }

// HÀM THỰC THI THÔNG TIN CÁ NHÂN KHÁCH HÀNG
function initUserInfor() {
  const loginLink = document.getElementById("loginLink");
  const userPopup = document.getElementById("userPopup");
  if (!loginLink) return;

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn === "true" && currentUser) {
    loginLink.removeAttribute("href");
    loginLink.querySelector("img").addEventListener("click", (e) => {
      e.preventDefault();
      userPopup.style.display = userPopup.style.display === "block" ? "none" : "block";
    });

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find(u => u.email === currentUser.email) || currentUser;

    document.getElementById("infoHoTen").textContent = foundUser.hoTen || "Chưa có";
    document.getElementById("infoEmail").textContent = foundUser.email || "Chưa có";
    document.getElementById("infoGioiTinh").textContent = foundUser.gioiTinh || "Chưa có";
    document.getElementById("infoSinhNhat").textContent = foundUser.sinhNhat || "Chưa có";
    document.getElementById("infoSdt").textContent = foundUser.soDienThoai || "Chưa có";
    document.getElementById("infoDiaChi").textContent = foundUser.diaChi || "Chưa có";
  } else {
    loginLink.setAttribute("href", "Login.html");
  }


  document.addEventListener("click", (event) => {
    if (userPopup && !userPopup.contains(event.target) && !loginLink.contains(event.target)) {
      userPopup.style.display = "none";
    }
  });

  updateCartButtonVisibility();
}

// HÀM THỰC THI THAY ĐỔI THÔNG TIN KHÁCH HÀNG
function changeInformation() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    showGlobalToast("Bạn cần đăng nhập để thay đổi thông tin.", true);
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const foundUser = users.find(u => u.email === currentUser.email);

  if (!foundUser) {
    showGlobalToast("Không tìm thấy thông tin người dùng!", true);
    return;
  }

  document.getElementById("editEmail").value = foundUser.email || "";
  document.getElementById("editHoTen").value = foundUser.hoTen || "";
  document.getElementById("editGioiTinh").value = foundUser.gioiTinh || "Nam";
  document.getElementById("editSinhNhat").value = foundUser.sinhNhat || "";
  document.getElementById("editSoDienThoai").value = foundUser.soDienThoai || "";
  document.getElementById("editDiaChi").value = foundUser.diaChi || "";

  document.getElementById("infoModal").classList.add("show");
}

function closeModal(id) { document.getElementById(id).classList.remove("show"); }

// HÀM THỰC THI LƯU THÔNG TIN KHÁCH HÀNG
function saveInformation(event) {
  event.preventDefault();

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const foundUser = users.find(u => u.email === currentUser.email);

  if (!foundUser) {
    showGlobalToast("Không tìm thấy người dùng!", true);
    return;
  }

  // Cập nhật thông tin
  foundUser.hoTen = document.getElementById("editHoTen").value;
  foundUser.diaChi = document.getElementById("editDiaChi").value;
  foundUser.gioiTinh = document.getElementById("editGioiTinh").value;
  foundUser.sinhNhat = document.getElementById("editSinhNhat").value;

  // Cập nhật mảng users
  const userIndex = users.findIndex(u => u.email === currentUser.email);
  if (userIndex !== -1) {
    users[userIndex] = foundUser;
  }

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(foundUser)); // Cập nhật currentUser

  // Cập nhật hiển thị
  document.getElementById("infoHoTen").textContent = foundUser.hoTen;
  document.getElementById("infoDiaChi").textContent = foundUser.diaChi;
  document.getElementById("infoGioiTinh").textContent = foundUser.gioiTinh;
  document.getElementById("infoSinhNhat").textContent = foundUser.sinhNhat;
  document.getElementById("infoSdt").textContent = foundUser.soDienThoai;

  showGlobalToast("Cập nhật thông tin thành công!", false);
  closeModal("infoModal");
}

// HÀM THỰC THI LỊCH SỬ ĐƠN HÀNG CỦA KHÁCH HÀNG
function showOrders(page = 1) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const orders = JSON.parse(localStorage.getItem("orders")) || {};
  const userOrders = orders[currentUser.email] || [];
  const orderContent = document.getElementById("orderContent");
  const paginationContainerId = "order-history-pagination"; // ID của container phân trang

  const searchInput = document.getElementById("orderSearchInput");
  const keyword = searchInput ? searchInput.value.toLowerCase().trim() : "";

  if (!orderContent) return;

  if (userOrders.length === 0) {
    orderContent.innerHTML = "<p>Bạn chưa có đơn hàng nào.</p>";
    // KHÔNG cần hiển thị modal ở đây, vì hàm này được gọi TỪ modal
    return;
  }

  // (Giả định hàm parseVNDate đã có trong phạm vi toàn cục)
  const sortedOrders = [...userOrders].sort((a, b) => {
    // parseVNDate là hàm ta đã tạo ở Vùng 1
    const dateA = parseVNDate(a.date) || 0;
    const dateB = parseVNDate(b.date) || 0;
    return dateB - dateA; // Sắp xếp mới nhất lên đầu
  });

  // === Lọc đơn hàng theo từ khóa (Giữ nguyên) ===
  let filteredOrders = sortedOrders;
  if (keyword) {
    filteredOrders = sortedOrders.filter(order => {
      const orderIdMatch = (order.id || "").toLowerCase().includes(keyword);
      const productMatch = order.products.some(p =>
        p.name.toLowerCase().includes(keyword)
      );
      return orderIdMatch || productMatch;
    });
  }

  if (filteredOrders.length === 0) {
    orderContent.innerHTML = `<p style="text-align:center;">Không tồn tại đơn hàng mà bạn muốn kiếm (từ khóa: "${keyword}").</p>
                              <div class="pagination" id="${paginationContainerId}"></div>`;

    // Gọi helper để xóa các nút phân trang cũ
    renderPaginationHelper(paginationContainerId, 0, 1, () => { });

    document.getElementById("orderModal").classList.add("show"); // Vẫn hiển thị modal
    return;
  }

  const isMobile = window.innerWidth <= 768;
  const ordersPerPage = isMobile ? 5 : 10;
  const totalOrders = filteredOrders.length;
  const totalPages = Math.ceil(totalOrders / ordersPerPage);

  if (page < 1) page = 1;
  if (page > totalPages) page = totalPages;

  const startIndex = (page - 1) * ordersPerPage;
  const endIndex = startIndex + ordersPerPage;
  const paginatedOrders = filteredOrders.slice(startIndex, endIndex);

  let html = `
    <table id="orderHistoryTable">
      <thead>
        <tr>
          <th>Mã đơn hàng</th>
          <th>Ngày đặt</th>
          <th>Giao hàng dự kiến</th> <th>Sản phẩm</th>
          <th>Tổng tiền</th>
          <th>Trạng thái</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
  `;

  paginatedOrders.forEach((order) => {
    const productsHTML = order.products.map(p => `
      <div class="order-product-item">
        <img src="${p.img || 'image/logonhom.png'}" alt="${p.name}" class="order-product-image">
        <div class="order-product-details">
          <span class="order-product-name">${p.name}</span>
          <span class="order-product-qty">Số lượng: ${p.quantity}</span>
        </div>
      </div>
    `).join("");

    let statusColor;
    switch (order.status) {
      case "Đang xử lý": statusColor = "orange"; break;
      case "Đang giao hàng": statusColor = "#3498db"; break;
      case "Đã giao thành công": statusColor = "green"; break;
      case "Đã hủy": statusColor = "red"; break;
      default: statusColor = "orange";
    }

    let statusDisplay = order.status || "—";
    if (order.status === "Đã hủy" && order.cancellationReason) {
      statusDisplay += `<br><small style="font-style: italic; color: #555;">(Lý do: ${order.cancellationReason})</small>`;
    }

    const isCancelable = order.status === "Đang xử lý";

    html += `
      <tr>
        <td data-label="Mã ĐH:">${order.id || "—"}</td>
        <td data-label="Ngày đặt:">${order.date || "—"}</td>
        <td data-label="Giao dự kiến:">${order.ngayGiaoDuKien || "—"}</td> <td data-label="Sản phẩm:" class="order-products-cell">${productsHTML}</td>
        <td data-label="Tổng tiền:">${(order.total || 0).toLocaleString()} VNĐ</td>
        <td data-label="Trạng thái:" style="color:${statusColor}; font-weight:600;">${statusDisplay}</td>
        <td data-label="Hành động:">
          ${isCancelable
        ? `<button class="cancel-btn" onclick="cancelOrder('${order.id}')">Hủy</button>`
        : "—"
      }
        </td>
      </tr>
    `;
  });

  html += "</tbody></table>";

  html += `<div class="pagination" id="${paginationContainerId}"></div>`;
  orderContent.innerHTML = html;

  renderPaginationHelper(paginationContainerId, totalPages, page, (p) => showOrders(p), 'span');

  document.getElementById("orderModal").classList.add("show");
}

// HÀM THỰC THI HỦY ĐƠN HÀNG
async function cancelOrder(orderId) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  let orders = JSON.parse(localStorage.getItem("orders")) || {};
  const userOrders = orders[currentUser.email] || [];

  const order = userOrders.find(o => o.id === orderId);
  if (!order) {
    showGlobalToast("Không tìm thấy đơn hàng!", true);
    return;
  }

  if (order.status !== "Đang xử lý") {
    showGlobalToast("Đơn hàng này không thể hủy (có thể đã bị hủy hoặc đang được giao)!", true);
    return;
  }

  const userConfirmed = await showConfirmModal("Bạn có chắc chắn muốn hủy đơn hàng này?");
  if (!userConfirmed) return;

  const reason = await openReasonModal("Vui lòng nhập lý do hủy đơn hàng:");

  // Nếu người dùng nhấn "Hủy bỏ" (reason = null)
  if (reason === null) {
    return; // Dừng thao tác
  }

  order.status = "Đã hủy";
  order.cancellationReason = reason; // Lưu lý do (đã trim)

  orders[currentUser.email] = userOrders;
  localStorage.setItem("orders", JSON.stringify(orders));

  showGlobalToast("Đơn hàng đã được hủy!", false);
  showOrders();
}

// HÀM ĐIỀN LÝ DO HỦY CỦA KHÁCH HÀNG
function openReasonModal(title) {
  const modal = document.getElementById("reasonModal");
  const titleEl = document.getElementById("reasonModalTitle");
  const inputEl = document.getElementById("reasonInput");
  const warnEl = document.getElementById("reasonWarn");

  if (!modal || !titleEl || !inputEl || !warnEl) {
    console.error("Không tìm thấy các thành phần của Modal Lý Do!");
    return Promise.resolve(null); // Trả về null nếu không tìm thấy modal
  }

  titleEl.innerText = title;
  inputEl.value = "";
  warnEl.style.display = "none";
  modal.style.display = "flex";

  return new Promise((resolve) => {
    reasonModalResolver = resolve;
  });
}

// HÀM NÚT HỦY ĐƠN HÀNG SAU KHI ĐIỀN LÝ DO
function submitReason(event) {
  event.preventDefault();
  const inputEl = document.getElementById("reasonInput");
  const warnEl = document.getElementById("reasonWarn");
  const reason = inputEl.value.trim();

  if (reason === "") {
    warnEl.style.display = "block";
    return;
  }

  warnEl.style.display = "none";
  document.getElementById("reasonModal").style.display = "none";
  if (reasonModalResolver) {
    reasonModalResolver(reason);
  }
}

// HÀM NÚT KHÔNG HỦY ĐƠN HÀNG NỮA
function cancelReason() {
  document.getElementById("reasonModal").style.display = "none";
  if (reasonModalResolver) {
    reasonModalResolver(null); // Trả về null khi hủy
  }
}

// HÀM TÌM KIẾM CHÍNH DƯỚI HEADER
function searchCarAndShowDetail() {
  if (typeof allProducts === 'undefined' || typeof showDetail === 'undefined') {
    showGlobalToast('Lỗi: Dữ liệu chưa tải xong. Vui lòng thử lại.', true);
    return;
  }

  const queryInput = document.getElementById('carSearchInput');
  const query = queryInput.value.toLowerCase().trim();

  if (!query) {
    // Lỗi: Bỏ trống
    showGlobalToast('Vui lòng nhập tên xe hoặc mã để tìm.', true);
    return;
  }

  // Lấy dữ liệu xe (car) từ allProducts
  const carProducts = Object.values(allProducts).filter(p => p.type === 'xe-hoi' && p.active);

  const matches = carProducts.filter(p =>
    p.name.toLowerCase().includes(query) || // Tìm theo tên (vd: "Accord")
    p.code.toLowerCase() === query ||       // Tìm theo code (vd: "3")
    p.id.toLowerCase() === query            // Tìm theo ID (vd: "car3")
  );

  if (matches.length === 1) {
    // Thành công
    const matchedCar = matches[0];

    // === SỬA Ở ĐÂY ===
    // Gọi showDetail bằng ID đầy đủ (vd: "car8")
    showDetail(matchedCar.id);
    // === KẾT THÚC SỬA ===

    scrollToProduct();
    // Tùy chọn: hiển thị toast thành công
    showGlobalToast('Đã tìm thấy: ' + matchedCar.name, false);

  } else if (matches.length === 0) {
    // Lỗi: Không tìm thấy
    showGlobalToast('Không tìm thấy xe nào khớp với "' + queryInput.value + '".', true);
    hideDetail();

  } else {
    // Lỗi: Tìm thấy quá nhiều
    showGlobalToast('Tìm thấy ' + matches.length + ' kết quả. Vui lòng nhập cụ thể hơn.', true);
    hideDetail();
  }
}

/* ==================================================================================================
 * THẺ DIV B1
 * ===================================================================================================*/
function sliderImage() {
  const slides = document.querySelectorAll(".sliders img");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  if (slides.length === 0 || !prevBtn || !nextBtn) return;

  let current = 0;

  function changeSlide(next) {
    const currentSlide = slides[current];
    const nextSlide = slides[next];

    currentSlide.classList.remove("active");
    currentSlide.classList.add("to-left");
    nextSlide.classList.add("active", "from-right");

    setTimeout(() => {
      currentSlide.classList.remove("to-left");
      nextSlide.classList.remove("from-right");
    }, 800);

    current = next;
  }

  function nextSlide() {
    const next = (current + 1) % slides.length;
    changeSlide(next);
  }

  function prevSlide() {
    const prev = (current - 1 + slides.length) % slides.length;
    changeSlide(prev);
  }

  nextBtn.addEventListener("click", nextSlide);
  prevBtn.addEventListener("click", prevSlide);

  setInterval(nextSlide, 3000);
}

/* ==================================================================================================
 * THẺ DIV B2
 * ===================================================================================================*/
function initB2Slider() {
  const productGrid = document.getElementById("products");
  if (!productGrid) return;

  const productTypes = JSON.parse(localStorage.getItem('productTypes')) || {};
  const xeHoiType = productTypes['xe-hoi'];
  if (!xeHoiType || !xeHoiType.active) {
    const b2Section = document.getElementById("targetDiscount"); // (id="targetDiscount" là của div.b2)
    if (b2Section) b2Section.style.display = 'none';
    return; // Không render gì cả
  }
  productGrid.innerHTML = "";

  // Lấy 3 xe đầu tiên CÓ HOẠT ĐỘNG
  const activeCars = Object.values(allProducts).filter(p => p.type === 'xe-hoi' && p.active);
  const carKeys = activeCars.slice(0, 3);

  carKeys.forEach(car => {
    const div = document.createElement("div");
    div.classList.add("product");

    div.innerHTML = `
        <div style="position:relative;width:100%"> <img src="${car.image}" alt="${car.name}"> </div>
        <h4>${car.name}</h4>
        <div class="price">${car.price}</div>
        <div class="muted">Mã: ${car.code}</div>
        <button onclick="addToCartFromDetail('${car.id}')"> Thêm vào giỏ </button>
        `;

    productGrid.appendChild(div);
  });

  const products = document.querySelectorAll(".b2 .product");
  if (products.length < 3) return;

  let current2 = 1;

  function updateCarousel() {
    products.forEach(p => p.classList.remove("left", "right", "active"));

    const total = products.length;
    const left = (current2 - 1 + total) % total;
    const right = (current2 + 1) % total;

    products[left].classList.add("left");
    products[current2].classList.add("active");
    products[right].classList.add("right");
  }

  products.forEach((p, index) => {
    p.onclick = () => {
      current2 = index;
      updateCarousel();
    };
  });

  updateCarousel();
}

/* ==================================================================================================
 * THẺ DIV B5
 * ===================================================================================================*/

// HÀM TẠO XE
function createCar(page = 1) { // Thêm tham số page
  const productList = document.getElementById("productList");
  // Lấy thẻ div phân trang mới
  const paginationContainer = document.getElementById("car-pagination");
  if (!productList || !paginationContainer) return;

  // Kiểm tra loại "xe-hoi" active (giữ nguyên)
  const productTypes = JSON.parse(localStorage.getItem('productTypes')) || {};
  const xeHoiType = productTypes['xe-hoi'];
  if (!xeHoiType || !xeHoiType.active) {
    const b5Section = document.getElementById("targetProduct");
    if (b5Section) b5Section.style.display = 'none';
    return;
  }

  // Xóa nội dung cũ
  productList.innerHTML = "";
  paginationContainer.innerHTML = "";

  // Logic phân trang
  const perPage = 8; // Hiển thị 8 xe mỗi trang (2 hàng)
  const activeCars = Object.values(allProducts).filter(p => p.type === 'xe-hoi' && p.active);

  const totalPages = Math.ceil(activeCars.length / perPage);
  const currentCars = activeCars.slice((page - 1) * perPage, page * perPage);

  // Render danh sách xe của trang hiện tại
  currentCars.forEach(car => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product2");
    productDiv.onclick = () => showDetail(car.id);

    productDiv.innerHTML = `
      <div class="name">${car.name}</div>
      <div class="price2">Giá chỉ từ ${car.price}</div>
      <img src="${car.image}" alt="${car.name}">
    `;

    productList.appendChild(productDiv);
  });
  renderPaginationHelper("car-pagination", totalPages, page, (p) => createCar(p), 'h2');
}

// HÀM SHOW CHI TIẾT XE
function showDetail(carId) {
  // 1. Lấy sản phẩm từ allProducts
  const carProduct = allProducts[carId];
  if (!carProduct || carProduct.type !== 'xe-hoi') {
    console.error("showDetail: Không tìm thấy sản phẩm xe hơi trong allProducts với ID:", carId);
    return;
  }

  // 2. Lấy dữ liệu chi tiết từ originalData
  const car = carProduct.originalData;
  if (!car) {
    console.error("showDetail: Không tìm thấy originalData cho xe:", carId);
    return;
  }
  // === KẾT THÚC SỬA ===

  // 3. Điền thông tin (Giữ nguyên logic cũ, chỉ đổi nguồn)
  document.getElementById('detailName').textContent = car.name;
  document.getElementById('detailPrice').textContent = "Giá: " + car.price;
  document.getElementById('detailImg').src = car.image; // Ảnh chính

  // 4. Điền Specs và Features (Đã có sẵn trong car)
  let specsHTML = (car.specs || []).map(spec => `<li>${spec}</li>`).join('');
  document.getElementById('detailSpecs').innerHTML = specsHTML;

  let featuresHTML = (car.features || []).map(feature => `<li>${feature}</li>`).join('');
  document.getElementById('detailFeatures').innerHTML = featuresHTML;

  // 5. Điền màu xe (Đã có sẵn trong car)
  const dotsContainer = document.getElementById("colorDots");
  dotsContainer.innerHTML = "";
  (car.types || []).forEach((img, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    dot.style.backgroundColor = img.color;
    if (index === 0) dot.classList.add("active");

    // Sửa hàm onclick để truyền carId (vd: "car8") và index
    dot.onclick = () => changeCarImage(carId, index, dot);
    dotsContainer.appendChild(dot);
  });

  // 6. Gán nút "Thêm vào giỏ" (Dùng carId)
  document.querySelector(".add-to-cart-btn").setAttribute("onclick", `addToCartFromDetail('${carId}')`);

  // 7. Hiển thị chi tiết (Giữ nguyên)
  document.getElementById('productList').style.display = 'none';
  document.getElementById('car-pagination').style.display = 'none';
  document.getElementById('carDetail').style.display = 'flex';

  // 8. Cập nhật biến toàn cục
  window.currentCarId = carId; // Lưu ID (vd: "car8")
  window.currentCar = car;     // Lưu originalData

  if (car.types && car.types.length > 0) {
    window.currentImg = car.types[0].src;
  } else {
    window.currentImg = car.image;
  }
}

// HÀM THAY ĐỔI HÌNH ẢNH XE (MÀU SẮC XE)
function changeCarImage(carId, imageIndex, dotElement) {
  const carProduct = allProducts[carId];
  if (!carProduct) return;
  const car = carProduct.originalData;
  if (!car || !car.types) return;
  // === KẾT THÚC SỬA ===

  const img = document.getElementById("detailImg");
  const newSrc = car.types[imageIndex].src;

  img.style.opacity = 0;
  setTimeout(() => {
    img.src = newSrc;
    img.style.opacity = 1;
  }, 300);

  window.currentImg = newSrc;

  document.querySelectorAll("#colorDots .dot").forEach(dot => dot.classList.remove("active"));
  dotElement.classList.add("active");
}

// HÀM ẨN CHI TIẾT XE
function hideDetail() {
  document.getElementById('carDetail').style.display = 'none';
  document.getElementById('productList').style.display = 'grid';
  document.getElementById('car-pagination').style.display = 'flex';
  window.currentImg = null;
}

/* ==================================================================================================
 * THẺ DIV B6
 * ===================================================================================================*/

// Biến toàn cục này sẽ được `setupTabsAndFilters` điền vào
let allData = {};

// HÀM TẠO SẢN PHẨM TRONG B6
function createProductCard(product, type) {
  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-price">${product.price}</p>
          <p class="product-description">${product.description || ''}</p> 
          <p class="product-code">Mã: ${product.id}</p> <button class="add-to-cart-btn">Thêm vào giỏ</button>
      </div>
      `;
  const btn = card.querySelector(".add-to-cart-btn");
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    window.addProductToCart(product.id, type);
  });
  return card;
}

// HÀM GIAO DIỆN SẢN PHẨM TRONG B6
function displayProducts(containerId, paginationId, data, type, page = 1, perPage = 10) {
  const container = document.getElementById(containerId);
  const pagination = document.getElementById(paginationId);
  if (!container || !pagination) return;

  container.innerHTML = "";
  pagination.innerHTML = "";

  // Lọc chỉ hiển thị sản phẩm active
  const activeData = data.filter(p => p.active);

  const totalPages = Math.max(1, Math.ceil(activeData.length / perPage));

  // Đảm bảo trang hiện tại luôn hợp lệ
  if (page < 1) page = 1;
  if (page > totalPages) page = totalPages;

  const current = activeData.slice((page - 1) * perPage, page * perPage);
  current.forEach(p => container.appendChild(createProductCard(p, type)));

  const callback = (p) => displayProducts(containerId, paginationId, data, type, p, perPage);
  renderPaginationHelper(paginationId, totalPages, page, callback, 'span');
}

// HÀM PHÂN TAB (PHỤ TÙNG, PHÙ KIỆN,...)
function setupTabsAndFilters() {
  const productTypes = JSON.parse(localStorage.getItem('productTypes'));
  if (!productTypes) return;

  const tabButtonContainer = document.querySelector(".b6 .tabs");
  const tabContentContainer = document.querySelector(".b6");
  const searchFil = tabButtonContainer?.querySelector(".searchfil");
  const tabDropdown = document.getElementById('tabDropdown'); // THÊM DÒNG NÀY

  if (!tabButtonContainer || !tabContentContainer || !searchFil) return;

  // Xóa các tab và content cũ
  document.querySelectorAll(".b6 .tab").forEach(t => t.remove());
  document.querySelectorAll(".b6 .tab-content").forEach(c => c.remove());

  allData = {}; // Reset

  // Lấy toàn bộ sản phẩm (nguồn dữ liệu chính xác)
  const allProductsList = Object.values(allProducts);

  const displayTypes = Object.keys(productTypes).filter(id => id !== 'xe-hoi');
  let isFirst = true;

  // XÓA VÀ TẠO LẠI DROPDOWN OPTIONS
  if (tabDropdown) {
    tabDropdown.innerHTML = ''; // Xóa options cũ
  }

  displayTypes.forEach(typeId => {
    const type = productTypes[typeId];
    if (!type || !type.active) return; // CHỈ HIỂN THỊ NẾU ACTIVE

    // THÊM OPTION VÀO DROPDOWN
    if (tabDropdown) {
      const option = document.createElement("option");
      option.value = type.id;
      option.textContent = type.name;
      tabDropdown.appendChild(option);
    }

    // Tạo Tab Content
    const contentDiv = document.createElement("div");
    contentDiv.id = type.id;
    contentDiv.className = "tab-content";
    contentDiv.innerHTML = `
        <div id="${type.id}-container" class="products-grid"></div>
        <div class="pagination" id="${type.id}-pagination"></div>
    `;

    if (isFirst) {
      if (tabDropdown) tabDropdown.value = type.id; // Chọn option đầu tiên
      contentDiv.classList.add("active");
      isFirst = false;
    }

    // Thêm vào DOM
    tabContentContainer.appendChild(contentDiv);

    // Nạp dữ liệu vào allData
    allData[type.id] = allProductsList.filter(p => p.type === type.id);

    // Hiển thị sản phẩm cho tab
    displayProducts(`${type.id}-container`, `${type.id}-pagination`, allData[type.id], type.id);
  });

  // Cập nhật bộ lọc hãng xe (danh mục)
  const brandFilter = document.getElementById("filterBrand");
  if (brandFilter) {
    brandFilter.innerHTML = '<option value="">Lọc theo hãng xe</option>';
    let allCategories = new Set();

    Object.values(productTypes).forEach(type => {
      if (type.active) {
        type.categories.forEach(cat => allCategories.add(cat));
      }
    });
    allCategories.add("khac");

    allCategories.forEach(cat => {
      const catName = cat.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()); // Format tên
      brandFilter.innerHTML += `<option value="${cat}">${catName}</option>`;
    });
  }
}

window.applyFilters = function () {
  runB6CombinedSearch(1);
};

window.searchB6 = function () {
  runB6CombinedSearch(1);
};

// HÀM TÌM KIẾM TRONG DIV B6
function runB6CombinedSearch(page = 1) {
  // 1. Lấy tất cả giá trị từ bộ lọc và ô tìm kiếm
  const priceFilter = document.getElementById("filterPrice")?.value;
  const brandFilter = document.getElementById("filterBrand")?.value;
  const keyword = document.getElementById("searchB6")?.value.toLowerCase().trim();

  // 2. Lấy tab hiện tại
  const activeTab = document.querySelector(".tab-content.active");
  if (!activeTab) return;
  const tabId = activeTab.id;

  // 3. Lấy dữ liệu gốc (LUÔN BẮT ĐẦU TỪ allData)
  const data = allData[tabId] || [];

  // 4. Lọc kết hợp
  const result = data.filter(p => {
    if (!p || !p.active) return false; // Bỏ qua sp ẩn
    let match = true; // Mặc định là khớp

    // --- Lọc giá ---
    const price = parseInt(p.price.replace(/[^\d]/g, "")) || 0;
    if (priceFilter) {
      switch (priceFilter) {
        case "duoi1trieu": if (price >= 1000000) match = false; break;
        case "1-3trieu": if (price < 1000000 || price > 3000000) match = false; break;
        case "3-5trieu": if (price < 3000000 || price > 5000000) match = false; break;
        case "tren5trieu": if (price <= 5000000) match = false; break;
      }
    }
    if (!match) return false; // Thoát sớm nếu không khớp giá

    // --- Lọc hãng xe (danh mục) ---
    const pCat = p.category;
    if (brandFilter && brandFilter !== "") {
      if (pCat !== brandFilter) {
        match = false;
      }
    }
    if (!match) return false; // Thoát sớm nếu không khớp hãng

    // --- Lọc từ khóa (Tên hoặc Mã) ---
    if (keyword) {
      const nameMatch = p.name.toLowerCase().includes(keyword);
      const idMatch = p.id.toLowerCase().includes(keyword);
      if (!nameMatch && !idMatch) {
        match = false;
      }
    }

    return match; // Trả về kết quả cuối cùng
  });

  // 5. Lưu kết quả này vào biến tạm
  filteredData[tabId] = result;

  // 6. Hiển thị kết quả hoặc thông báo "Không tồn tại"
  const containerId = `${tabId}-container`;
  const paginationId = `${tabId}-pagination`;
  const container = document.getElementById(containerId);
  const pagination = document.getElementById(paginationId);

  if (result.length === 0) {
    container.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 20px; font-size: 1.1em; color: white">Không tồn tại sản phẩm mà bạn muốn kiếm.</p>`;
    pagination.innerHTML = "";
  } else {
    // Hiển thị kết quả, reset về trang 1
    displayProducts(containerId, paginationId, result, tabId, 1);
  }
}

// HÀM RESET FILTER TRONG DIV b6
window.resetFilters = function () {
  const filterPrice = document.getElementById("filterPrice");
  const filterBrand = document.getElementById("filterBrand");
  const searchB6 = document.getElementById("searchB6");

  // 1. Xóa tất cả input (bao gồm cả search)
  if (filterPrice) filterPrice.value = "";
  if (filterBrand) filterBrand.value = "";
  if (searchB6) searchB6.value = "";

  const activeTab = document.querySelector(".tab-content.active");
  if (!activeTab) return;
  const tabId = activeTab.id;

  // 2. Xóa dữ liệu đã lọc
  delete filteredData[tabId];

  // 3. Hiển thị lại toàn bộ (trang 1)
  displayProducts(`${tabId}-container`, `${tabId}-pagination`, allData[tabId], tabId, 1);
};


/* ==================================================================================================
 * GIỎ HÀNG & MUA HÀNG
 * ===================================================================================================*/

// HÀM XÂY DỰNG GIỎ HÀNG
function renderCart() {
  const table = document.getElementById("cartTable");
  const totalEl = document.getElementById("total");
  if (!table || !totalEl) return;

  table.innerHTML = `
    <tr>
        <th>Sản phẩm</th>
        <th>Ảnh</th>
        <th>Giá</th>
        <th>Số lượng</th>
        <th>Thành tiền</th>
        <th>Hành động</th>
    </tr>
    `;

  let total = 0;
  if (cart.length === 0) {
    table.innerHTML += `<tr><td colspan="6">Giỏ hàng trống</td></tr>`;
    totalEl.textContent = "";
    return;
  }

  cart.forEach((item, i) => {
    const row = table.insertRow();
    row.insertCell().textContent = item.name;

    const imgCell = row.insertCell();
    const img = document.createElement("img");
    img.src = item.img || "image/logonhom.png";
    img.style.width = "10vw";
    img.style.borderRadius = "2vw";
    imgCell.appendChild(img);

    row.insertCell().textContent = item.price.toLocaleString("vi-VN") + " VNĐ";

    const qtyCell = row.insertCell();
    const input = document.createElement("input");
    input.type = "number";
    input.min = "1";
    input.value = item.quantity;
    input.onchange = async function () {

      const newQty = parseInt(this.value);

      // Lấy tồn kho hiện tại (item.code là productId)
      const currentStock = calculateInventory(item.code, new Date());

      if (isNaN(newQty) || newQty <= 0) {
        const userConfirmed = await showConfirmModal(`Bạn có chắc muốn xóa ${item.name} khỏi giỏ hàng?`);
        if (userConfirmed) {
          cart.splice(i, 1);
        } else {
          this.value = item.quantity; // Giữ nguyên giá trị cũ
          updateCart(); // Cập nhật lại UI
          return;
        }
      }
      // Kiểm tra nếu số lượng mới vượt tồn kho
      else if (newQty > currentStock) {
        showGlobalToast(`Sản phẩm [${item.name}] chỉ còn ${currentStock} sản phẩm. Đã tự động cập nhật số lượng.`, true);
        item.quantity = currentStock; // Tự động set về tối đa
      }
      // Hợp lệ
      else {
        item.quantity = newQty;
      }

      updateCart();
    };
    qtyCell.appendChild(input);

    const itemTotal = item.price * item.quantity;
    row.insertCell().textContent = itemTotal.toLocaleString("vi-VN") + " VNĐ";
    total += itemTotal;

    const delCell = row.insertCell();
    const btn = document.createElement("button");
    btn.textContent = "Xóa";
    btn.className = "delete-btn";
    btn.onclick = function () {
      if (confirm(`Bạn có chắc muốn xóa ${item.name} khỏi giỏ hàng?`)) {
        cart.splice(i, 1);
        updateCart();
      }
    };
    delCell.appendChild(btn);
  });

  totalEl.textContent = "Tổng cộng: " + total.toLocaleString("vi-VN") + " VNĐ";
}

// HÀM THÊM SẢN PHẨM VÀO GIỎ HÀNG
function addToCartFromDetail(productId) {
  if (!productId) return ashowGlobalToast("Không xác định được xe!", true);
  window.addProductToCart(productId, "xe-hoi");
}

window.addProductToCart = function (code, type) {
  const product = allProducts[code];

  if (!product) {
    showGlobalToast("Không tìm thấy sản phẩm!", true);
    return;
  }

  if (!product.active) {
    showGlobalToast("Sản phẩm này đang tạm hết hàng!", true);
    return;
  }

  // === BẮT ĐẦU THAY ĐỔI (Request 2) ===
  const currentStock = calculateInventory(product.id, new Date());
  const existing = cart.find(item => item.code === code);
  const currentInCart = existing ? existing.quantity : 0;

  if (currentInCart >= currentStock) {
    showGlobalToast(`Sản phẩm [${product.name}] chỉ còn ${currentStock} sản phẩm.\nBạn đã có tối đa số lượng trong giỏ hàng.`, true);
    return; // Không thêm nữa
  }

  if (currentStock <= 0) {
    showGlobalToast(`Sản phẩm [${product.name}] đã hết hàng!`, true);
    return;
  }

  const priceValue = parseInt(product.price.replace(/[^\d]/g, "")) || 0;
  const itemType = type || product.type;

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      code: product.id, // Dùng code (ID) từ allProducts
      name: product.name,
      price: priceValue,
      img: window.currentImg || product.image, // Dùng ảnh đã chọn cho xe hơi
      quantity: 1,
      type: itemType
    });
  }

  window.currentImg = null;

  updateCart(); // Cập nhật giỏ hàng
};

// HÀM CẬP NHẬT GIỎ HÀNG
function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();

  updateCartButtonVisibility();
}

function updateCartCount() {
  const el = document.getElementById("cartCount");
  if (!el) return;
  const total = cart.reduce((sum, i) => sum + i.quantity, 0);
  el.textContent = total;
}

// HÀM ẨN / HIỆN GIỎ HÀNG
function updateCartButtonVisibility() {
  const cartButton = document.getElementById("button-car");
  if (!cartButton) return;

  const hasItems = cart.length > 0;

  // SỬA LOGIC: Chỉ cần có hàng là hiển thị
  if (hasItems) {
    cartButton.style.display = 'block';
  } else {
    cartButton.style.display = 'none';
  }
}

// HÀM NÚT THANH TOÁN Ở GIỎ HÀNG
function thanhToan() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  if (!currentUser || !isLoggedIn) {
    window.location.href = "Login.html";
    return;
  }

  if (cart.length === 0) {
    showGlobalToast("Giỏ hàng của bạn đang trống!", true);
    return;
  }
  document.getElementById("cartModal").classList.remove("show");
  openPaymentModal();
}

// HÀM ĐIỀN THÔNG TIN THANH TOÁN
function openPaymentModal() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    window.location.href = "Login.html";
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const foundUser = users.find(u => u.email === currentUser.email);

  if (foundUser) {
    document.getElementById("paymentHoTen").value = foundUser.hoTen || "";
    document.getElementById("paymentSoDienThoai").value = foundUser.soDienThoai || "";
    document.getElementById("email").value = foundUser.email || "";
    document.getElementById("paymentDiaChi").value = foundUser.diaChi || "";
  }

  document.getElementById("paymentModal").classList.add("show");
  document.getElementById("warn").style.display = "none";
}

// HÀM LẤY PHƯƠNG THỨC THANH TOÁN
function getSelectedPaymentMethod() {
  const selected = document.querySelector('input[name="paymentMethod"]:checked');
  return selected ? selected.value : null;
}

// HÀM XÁC NHẬN THÔNG TIN THANH TOÁN
function informationPayment(event) {
  event.preventDefault();

  const hoTen = document.getElementById("paymentHoTen").value.trim();
  const soDienThoai = document.getElementById("paymentSoDienThoai").value.trim();
  const email = document.getElementById("email").value.trim();
  const diaChi = document.getElementById("paymentDiaChi").value.trim();
  const paymentMethod = getSelectedPaymentMethod();


  if (!paymentMethod) {
    showGlobalToast("Vui lòng chọn phương thức thanh toán!", true);
    return;
  }

  const ngayDatGoc = new Date();
  const ngayGiaoDuKien = new Date(ngayDatGoc);
  ngayGiaoDuKien.setDate(ngayDatGoc.getDate() + 14); // Thêm 14 ngày

  const ngayDatString = ngayDatGoc.toLocaleDateString('vi-VN', { year: 'numeric', month: '2-digit', day: '2-digit' });
  const ngayGiaoDuKienString = ngayGiaoDuKien.toLocaleDateString('vi-VN', { year: 'numeric', month: '2-digit', day: '2-digit' });

  // Cập nhật thông tin xác nhận
  document.getElementById("confirmCustomer").innerHTML = `
    <tr><td>Họ và tên:</td><td>${hoTen}</td></tr>
    <tr><td>Số điện thoại:</td><td>${soDienThoai}</td></tr>
    <tr><td>Email:</td><td>${email}</td></tr>
    <tr><td>Địa chỉ:</td><td>${diaChi}</td></tr>
    <tr><td style="font-weight: 600;">Ngày đặt:</td><td style="font-weight: 600;">${ngayDatString}</td></tr>
    <tr><td style="font-weight: 600;">Giao hàng dự kiến:</td><td style="font-weight: 600;">${ngayGiaoDuKienString}</td></tr>
  `;

  document.getElementById("confirmPaymentMethod").innerText =
    paymentMethod === "COD"
      ? "Thanh toán khi nhận hàng (COD)"
      : "Chuyển khoản ngân hàng";

  const confirmProducts = document.getElementById("confirmProducts");
  let total = 0;
  confirmProducts.innerHTML = cart
    .map((item) => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;
      return `
        <div style="display:flex; justify-content:space-between; padding:0.5% 0;">
          <span>${item.name} x${item.quantity}</span>
          <span>${itemTotal.toLocaleString()} VNĐ</span>
        </div>`;
    })
    .join("");

  document.getElementById("confirmTotal").innerText =
    total.toLocaleString() + " VNĐ";

  // Chuyển sang modal xác nhận
  document.getElementById("paymentModal").classList.remove("show");
  document.getElementById("confirmModal").classList.add("show");

  // Lưu tạm thông tin khách hàng vào localStorage (nếu cần)
  localStorage.setItem('tempOrderInfo', JSON.stringify({
    hoTen,
    soDienThoai,
    email,
    diaChi,
    ngayDat: ngayDatString,
    ngayGiaoDuKien: ngayGiaoDuKienString
  }));
}

// HÀM NÚT XÁC NHẬN GỬI ĐƠN HÀNG
function finalConfirm() {
  const method = getSelectedPaymentMethod();
  const tempInfo = JSON.parse(localStorage.getItem('tempOrderInfo'));

  if (!method || !tempInfo) {
    showGlobalToast("Lỗi: Không tìm thấy thông tin đơn hàng. Vui lòng thử lại!", true);
    closeModal("confirmModal");
    openPaymentModal();
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const orderId = "DH-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);

  if (currentUser) {
    let orders = JSON.parse(localStorage.getItem("orders")) || {};
    const userKey = currentUser.email;
    if (!orders[userKey]) orders[userKey] = [];

    orders[userKey].push({
      id: orderId,
      products: [...cart],
      total: total,
      method: method,
      date: tempInfo.ngayDat, // Lấy từ tempInfo
      ngayGiaoDuKien: tempInfo.ngayGiaoDuKien, // Lấy từ tempInfo
      status: "Đang xử lý",
      customerInfo: { // Chỉ lưu thông tin khách hàng, không lưu ngày
        hoTen: tempInfo.hoTen,
        soDienThoai: tempInfo.soDienThoai,
        email: tempInfo.email,
        diaChi: tempInfo.diaChi
      }
    });

    localStorage.setItem("orders", JSON.stringify(orders));
  }

  showGlobalToast(`Đơn hàng #${orderId} đã được gửi thành công!`, false);
  cart = [];
  localStorage.removeItem("cart");
  localStorage.removeItem("tempOrderInfo");
  updateCart();
  closeModal("confirmModal");
}



















































/* ==================================================================================================
 *
 * TOÀN BỘ DƯỚI ĐÂY CHẠY Ở TRANG LOGIN
 *
 * ===================================================================================================*/

// HIỆN FORM ĐĂNG KÝ
function hienDangKy() {
  const formDN = document.getElementById("formdangnhap");
  const formDK = document.getElementById("formdangky");
  const formQuen = document.getElementById("formquenmatkhau"); // <-- THÊM
  if (formDN && formDK) {
    formDN.style.display = "none";
    formDK.style.display = "block";
    if (formQuen) formQuen.style.display = "none"; // <-- THÊM
  }
}

// HIỆN FORM ĐĂNG NHẬP
function hienDangNhap() {
  const formDN = document.getElementById("formdangnhap");
  const formDK = document.getElementById("formdangky");
  const formQuen = document.getElementById("formquenmatkhau"); // <-- THÊM
  if (formDN && formDK) {
    formDK.style.display = "none";
    formDN.style.display = "block";
    if (formQuen) formQuen.style.display = "none"; // <-- THÊM
  }
}

// HIỆN FORM QUÊN MẬT KHẨU
function hienQuenMatKhau() {
  const formDN = document.getElementById("formdangnhap");
  const formDK = document.getElementById("formdangky");
  const formQuen = document.getElementById("formquenmatkhau");
  if (formDN && formDK && formQuen) {
    formDN.style.display = "none";
    formDK.style.display = "none";
    formQuen.style.display = "block";
  }
}

// HÀM THỰC THI QUÊN MẬT KHẨU
function ResetPassword(event) {
  event.preventDefault();

  const email = document.getElementById("quenEmail")?.value.trim();
  const soDienThoai = document.getElementById("quenSdt")?.value.trim();
  const newPassword = document.getElementById("quenPassword")?.value.trim();
  const confirmPassword = document.getElementById("quenConfirmPassword")?.value.trim();

  const warn5 = document.getElementById("warn5");
  const warn6 = document.getElementById("warn6");
  const warn7 = document.getElementById("warn7");

  if (warn5) warn5.style.display = "none";
  if (warn6) warn6.style.display = "none";
  if (warn7) warn7.style.display = "none";

  if (!email || !soDienThoai || !newPassword || !confirmPassword) {
    if (warn5) warn5.style.display = "block";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const userIndex = users.findIndex(u => u.email === email);

  if (userIndex === -1) {
    if (warn6) warn6.style.display = "block";
    return;
  }

  const user = users[userIndex];

  if (user.soDienThoai !== soDienThoai) {
    if (warn6) warn6.style.display = "block"; // SĐT không khớp
    return;
  }

  if (newPassword.length < 6) {
    if (warn7) {
      warn7.innerText = "Mật khẩu mới phải có ít nhất 6 ký tự.";
      warn7.style.display = "block";
    }
    return;
  }

  if (newPassword !== confirmPassword) {
    if (warn7) {
      warn7.innerText = "Mật khẩu mới không khớp!";
      warn7.style.display = "block";
    }
    return;
  }

  users[userIndex].password = newPassword;
  localStorage.setItem("users", JSON.stringify(users));

  showGlobalToast("Đổi mật khẩu thành công! Mời bạn đăng nhập.", false);
  hienDangNhap();
}

// HÀM THỰC THI ĐĂNG KÝ

function Register(event) {
  event.preventDefault();

  const hoTen = document.getElementById("dangKyHoTen")?.value.trim();
  const email = document.getElementById("dangKyEmail")?.value.trim();
  const password = document.getElementById("dangKyPassword")?.value.trim();
  const soDienThoai = document.getElementById("dangKySdt")?.value.trim();
  const gioiTinh = document.getElementById("dangKyGioiTinh")?.value;
  const diaChi = document.getElementById("dangKyDiaChi")?.value.trim();
  const sinhNhat = document.getElementById("dangKySinhNhat")?.value;

  const warn3 = document.getElementById("warn3");
  const warn4 = document.getElementById("warn4");

  if (warn3) warn3.style.display = "none";
  if (warn4) warn4.style.display = "none";

  if (!email || !password || !soDienThoai || !gioiTinh || !sinhNhat || !diaChi) {
    if (warn3) warn3.style.display = "block";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(u => u.email === email)) {
    if (warn4) warn4.style.display = "block";
    return;
  }

  const newUser = {
    hoTen: hoTen || email.split('@')[0],
    email: email,
    password: password,
    soDienThoai: soDienThoai,
    gioiTinh: gioiTinh,
    diaChi: diaChi,
    sinhNhat: sinhNhat,
    role: "Khách hàng",
    active: true,
    registerDate: new Date().toLocaleDateString('vi-VN')
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  showGlobalToast("Đăng ký thành công! Mời bạn đăng nhập.", false);
  hienDangNhap();
}

// HÀM THỰC THI ĐĂNG NHẬP

function Login(event) {
  event.preventDefault();

  const email = document.getElementById("dangNhapEmail")?.value.trim();
  const password = document.getElementById("dangNhapPassword")?.value.trim();

  const warn1 = document.getElementById("warn1");
  const warn2 = document.getElementById("warn2");

  if (warn1) warn1.style.display = "none";
  if (warn2) warn2.style.display = "none";

  if (!email || !password) {
    if (warn1) warn1.style.display = "block";
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    if (!user.active) {
      showGlobalToast("Tài khoản của bạn đã bị khóa. Vui lòng liên hệ quản trị viên.", true);
      return;
    }

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify(user));

    window.location.href = "Main.html";
  } else {
    if (warn2) warn2.style.display = "block";
  }
}

// HÀM THỰC THI ĐĂNG XUẤT 

function logout() {
  // Chỉ xóa session của khách hàng
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");

  updateCart(); // Cập nhật lại UI (vẫn giữ nguyên giỏ hàng)

  window.location.href = "Main.html";
}














































/* ==================================================================================================
 * TOÀN BỘ DƯỚI ĐÂY CHẠY ADMIN
 * ===================================================================================================*/

const ADMIN_PER_PAGE = 10;

let adminCurrentPages = {
  nguoidung: 1,
  loaisp: 1,
  danhmuc: 1,
  sanpham: 1,
  nhaphang: 1,
  giaban: 1,
  donhang: 1,
};

let allOrdersData = []; // Biến toàn cục để giữ danh sách đơn hàng 
const defaultPhieuNhapHang = []; // Mảng này sẽ chứa phiếu nhập mặc định, cố định

/**
 * Hàm này chạy 1 lần để tự động tạo một phiếu nhập kho mặc định
 * chứa TẤT CẢ sản phẩm từ dữ liệu gốc (cars, phuTungData, v.v.)
 * với giá vốn (giaNhap) được giả định bằng 70% giá bán.
 */
function createDefaultPhieuNhap() {
  // Chỉ tạo nếu mảng đang trống
  if (defaultPhieuNhapHang.length > 0) return;

  const defaultProducts = [];
  let defaultTotal = 0;

  // Hàm tiện ích nội bộ để chuyển giá "1.234.000 VNĐ" thành số 1234000
  const parsePrice = (priceStr) =>
    parseInt(String(priceStr).replace(/[^\d]/g, "")) || 0;

  // Giả định số lượng nhập kho và tỉ lệ giá vốn
  const defaultCarQty = 10; // Nhập 10 chiếc mỗi loại xe
  const defaultPartQty = 100; // Nhập 100 chiếc mỗi loại phụ tùng
  const costMargin = 0.7; // Giá vốn = 70% giá bán (giả định)

  // 1. Thêm Xe hơi
  Object.keys(cars).forEach((key) => {
    const item = cars[key];
    const sellingPrice = parsePrice(item.price);
    const costPrice = Math.round(sellingPrice * costMargin);
    defaultProducts.push({
      productId: `car${key}`, // ID sản phẩm (vd: "car1")
      name: item.name,
      soLuong: defaultCarQty,
      giaNhap: costPrice,
    });
    defaultTotal += costPrice * defaultCarQty;
  });

  // 2. Thêm Phụ tùng
  phuTungData.forEach((item) => {
    const sellingPrice = parsePrice(item.price);
    const costPrice = Math.round(sellingPrice * costMargin);
    defaultProducts.push({
      productId: item.code, // ID sản phẩm (vd: "ACCORD-NEPCODEN")
      name: item.name,
      soLuong: defaultPartQty,
      giaNhap: costPrice,
    });
    defaultTotal += costPrice * defaultPartQty;
  });

  // 3. Thêm Phụ kiện
  phuKienData.forEach((item) => {
    const sellingPrice = parsePrice(item.price);
    const costPrice = Math.round(sellingPrice * costMargin);
    defaultProducts.push({
      productId: item.code,
      name: item.name,
      soLuong: defaultPartQty,
      giaNhap: costPrice,
    });
    defaultTotal += costPrice * defaultPartQty;
  });

  // 4. Thêm Dầu nhờn
  dauNhonData.forEach((item) => {
    const sellingPrice = parsePrice(item.price);
    const costPrice = Math.round(sellingPrice * costMargin);
    defaultProducts.push({
      productId: item.code,
      name: item.name,
      soLuong: defaultPartQty,
      giaNhap: costPrice,
    });
    defaultTotal += costPrice * defaultPartQty;
  });

  // 5. Tạo phiếu nhập chính
  defaultPhieuNhapHang.push({
    id: "PN-KHO-DEFAULT-2024",
    ngayNhap: "2024-01-01",
    status: "completed", //Đặt là "completed" để không cho sửa/xóa
    products: defaultProducts,
    tongTien: defaultTotal,
  });
}

// CHẠY HÀM NÀY NGAY LẬP TỨC ĐỂ KHỞI TẠO PHIẾU NHẬP CỐ ĐỊNH
createDefaultPhieuNhap();

// KHỞI TẠO TRANG ADMIN
function initAdminPages() {
  const isAdminSessionActive = localStorage.getItem("isAdminLoggedIn") === "true";
  const currentAdmin = JSON.parse(localStorage.getItem("currentAdminUser"));

  const isAdminLoggedIn = isAdminSessionActive && currentAdmin && currentAdmin.role === "Quản trị viên";

  const background = document.getElementById("background");
  const adminC = document.getElementById("adminC");
  const formSPhinh = document.getElementById("formSPhinh");
  const imagePreview = document.getElementById("imagePreview");
  if (formSPhinh && imagePreview) {
    formSPhinh.addEventListener("change", function () {
      if (this.files && this.files[0]) {
        imagePreview.style.display = 'block';
        imagePreview.src = URL.createObjectURL(this.files[0]);
      } else {
        imagePreview.style.display = 'none';
      }
    });
  }

  if (isAdminLoggedIn) {
    // Đã đăng nhập -> Hiển thị Bảng điều khiển
    if (background) background.style.display = "none";
    if (adminC) adminC.style.display = "block";
    initUserManagement(); // Nạp tab người dùng mặc định
  } else {
    // Chưa đăng nhập -> Hiển thị Form Login
    if (background) background.style.display = "flex";
    if (adminC) adminC.style.display = "none";
    return;
  }

  const adminLogoutBtn = document.querySelector(".header .account .profile-menu li:last-child");
  const adminChangePassBtn = document.querySelector(".header .account .profile-menu li:first-child");

  const formThemLoaiSP = document.getElementById("formThemLoaiSP");
  if (formThemLoaiSP) {
    formThemLoaiSP.addEventListener("submit", (event) => {
      event.preventDefault(); // Ngăn tải lại trang
      themLoaiSP(); // Gọi hàm cũ
      formThemLoaiSP.reset(); // Xóa input
    });
  }

  const formThemDanhMuc = document.getElementById("formThemDanhMuc");
  if (formThemDanhMuc) {
    formThemDanhMuc.addEventListener("submit", (event) => {
      event.preventDefault(); // Ngăn tải lại trang
      themDanhMucSP(); // Gọi hàm cũ
      formThemDanhMuc.reset(); // Xóa input
    });
  }

  if (adminLogoutBtn) {
    adminLogoutBtn.addEventListener("click", async () => {
      const userConfirmed = await showConfirmModal("Bạn có chắc muốn đăng xuất?");
      if (userConfirmed) {
        localStorage.removeItem("isAdminLoggedIn");
        localStorage.removeItem("currentAdminUser");
        window.location.reload();
      }
    });
  }

  if (adminChangePassBtn) {
    adminChangePassBtn.addEventListener("click", openChangePassModal);
  }

  const accountBtn = document.querySelector(".header .account");
  const profileMenu = document.querySelector(".header .account .profile-menu");

  if (accountBtn && profileMenu) {
    accountBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // Ngăn sự kiện click nổi bọt
      profileMenu.style.display = profileMenu.style.display === "block" ? "none" : "block";
    });

    // Ẩn menu nếu click ra ngoài
    document.addEventListener("click", (e) => {
      if (!accountBtn.contains(e.target)) {
        profileMenu.style.display = "none";
      }
    });
  }

  const menuItems = document.querySelectorAll(".navbar li");
  const pages = document.querySelectorAll(".page");

  // Gán sự kiện cho Menu (ĐÃ SỬA ĐỂ RESET TRANG VỀ 1)
  menuItems.forEach((item) => {
    item.addEventListener("click", () => {
      menuItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");

      const pageId = "page-" + item.getAttribute("data-page");
      pages.forEach((p) => p.classList.remove("active"));
      const targetPage = document.getElementById(pageId);
      if (targetPage) targetPage.classList.add("active");

      // Load lại dữ liệu khi chuyển tab (GỌI TRANG 1)
      if (pageId === "page-nguoidung") renderAdminUsers(1);
      else if (pageId === "page-loaisp") renderLoaiSP(1);
      else if (pageId === "page-danhmuc") loadDanhMucPage(true); // true = reset trang
      else if (pageId === "page-nhaphang") loadPhieuNhapPage();
      else if (pageId === "page-giaban") loadGiaBanPage(true);
      else if (pageId === "page-donhang") loadDonHangPage(); // (Hàm này đã gọi render(1))
      else if (pageId === "page-tonkho") loadTonKhoPage();
    });
  });

  // =================================================================
  // === GÁN SỰ KIỆN CHO CÁC BẢNG ===
  // =================================================================

  // 0. Quản lý Người Dùng (Bảng và Nút)
  const pageNguoiDung = document.getElementById("page-nguoidung");
  if (pageNguoiDung) {

    // Gán sự kiện cho Form Thêm (ĐÃ SỬA)
    const formThemNguoiDung = document.getElementById("formThemNguoiDung");
    if (formThemNguoiDung) {
      formThemNguoiDung.addEventListener("submit", (event) => {
        event.preventDefault(); // Ngăn form tải lại trang

        // === LOGIC THÊM USER (PHIÊN BẢN ĐÚNG) ===
        const hoTen = document.getElementById("hoTenAdmin")?.value.trim();
        const email = document.getElementById("email")?.value.trim();
        const role = document.getElementById("role")?.value;
        const password = document.getElementById("password")?.value.trim();
        const gioiTinh = document.getElementById("gioiTinhAdmin")?.value;
        const soDienThoai = document.getElementById("soDienThoaiAdmin")?.value.trim();
        const diaChi = document.getElementById("diaChiAdmin")?.value.trim();

        if (adminUsers.find(u => u.email === email)) {
          showGlobalToast("Email đã tồn tại!", true);
          return;
        }

        const newUser = {
          hoTen: hoTen,
          email: email,
          role: role,
          password: password,
          active: true,
          soDienThoai: soDienThoai,
          diaChi: diaChi,
          gioiTinh: gioiTinh,
          sinhNhat: "", // Bổ sung các trường còn thiếu
          registerDate: new Date().toLocaleDateString('vi-VN')
        };

        adminUsers.push(newUser);
        localStorage.setItem("users", JSON.stringify(adminUsers));
        renderAdminUsers(1); // Tải lại trang 1

        formThemNguoiDung.reset(); // Xóa các ô input
      });
    }

    // Gán sự kiện cho Bảng (nút Sửa, Xóa, Khóa)
    const userTableBody = pageNguoiDung.querySelector("#userTable tbody");
    if (userTableBody) {
      userTableBody.addEventListener("click", async (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;

        const email = btn.dataset.email;
        if (!email) return;

        const user = adminUsers.find(u => u.email === email);
        const index = adminUsers.findIndex(u => u.email === email);

        if (!user) return;

        if (user.email === "adminixs@gmail.com" && !btn.classList.contains("reset-btn")) {
          if (!btn.classList.contains("edit-btn")) {
            showGlobalToast("Không thể thao tác với tài khoản quản trị viên gốc!", true);
            return;
          }
        }

        if (btn.classList.contains("edit-btn")) {
          if (user.email === "adminixs@gmail.com") {
            showGlobalToast("Không thể sửa tài khoản quản trị viên gốc!", true);
            return;
          }
          openUserEditModal(email); // Gọi hàm mở modal
        }
        else if (btn.classList.contains("delete-btn")) {
          const userConfirmed = await showConfirmModal(`Bạn có chắc muốn xóa ${user.hoTen || user.email}?`);
          if (userConfirmed) {
            if (index > -1) {
              adminUsers.splice(index, 1);
              localStorage.setItem("users", JSON.stringify(adminUsers));
              renderAdminUsers(adminCurrentPages.nguoidung);
            }
          }
        } else if (btn.classList.contains("lock-btn")) {
          user.active = !user.active;
          localStorage.setItem("users", JSON.stringify(adminUsers));
          renderAdminUsers(adminCurrentPages.nguoidung);
        } else if (btn.classList.contains("reset-btn")) {
          user.password = "123456";
          localStorage.setItem("users", JSON.stringify(adminUsers));
          showGlobalToast(`Mật khẩu của ${user.hoTen || user.email} đã reset về: 123456`, false);
          renderAdminUsers(adminCurrentPages.nguoidung);
        }
      });
    }
  }

  // 1. Quản lý Loại SP (Bảng)
  const pageLoaiSP = document.getElementById("page-loaisp");
  if (pageLoaiSP) {
    pageLoaiSP.addEventListener("click", function (e) {
      const btn = e.target.closest("button");
      if (!btn) return;
      const id = btn.dataset.id;

      if (!id) return;
      if (btn.classList.contains("edit-btn")) {
        suaLoaiSP(id);
      } else if (btn.classList.contains("lock-btn")) {
        toggleLoaiSP(id);
        renderLoaiSP(adminCurrentPages.loaisp); // Tải lại trang hiện tại
      } else if (btn.classList.contains("delete-btn")) {
        xoaLoaiSP(id);
        renderLoaiSP(1); // Tải lại trang 1
      }
    });
  }

  // 2. Quản lý Danh mục & Sản phẩm (Bảng)
  const pageDanhMuc = document.getElementById("page-danhmuc");
  if (pageDanhMuc) {
    pageDanhMuc.addEventListener("click", function (e) {
      const btn = e.target.closest("button");
      if (!btn) return;

      if (btn.id === 'showThemSPModalBtn') {
        openSanPhamModal();
        return;
      }

      if (btn.classList.contains("edit-btn")) {
        const id = btn.dataset.id;
        if (id) editSanPham(id);
      }
      else if (btn.classList.contains("lock-btn")) {
        const id = btn.dataset.id;
        if (id) {
          toggleSanPhamActive(id);
          renderSanPham(adminCurrentPages.sanpham); // Tải lại
        }
      }
      else if (btn.classList.contains("delete-btn")) {
        const id = btn.dataset.id; // Xóa sản phẩm
        const catId = btn.dataset.catid; // Xóa danh mục
        const loaiId = btn.dataset.loaiid; // Xóa danh mục

        if (id) {
          deleteSanPham(id);
          renderSanPham(1); // Tải lại trang 1
        } else if (catId && loaiId) {
          xoaDanhMucSP(loaiId, catId);
          renderCategoryTable(1); // Tải lại trang 1
        }
      }
    });
  }

  // 3. Quản lý Nhập Hàng (Bảng)
  const pageNhapHang = document.getElementById("page-nhaphang");
  if (pageNhapHang) {
    pageNhapHang.addEventListener("click", function (e) {
      const btn = e.target.closest("button");
      if (!btn) return;

      if (btn.id === 'showThemPhieuNhapModalBtn') {
        openPhieuNhapModal();
        return;
      }

      const id = btn.dataset.id;
      if (!id) return;
      if (btn.classList.contains("edit-btn")) {
        openPhieuNhapModal(id);
      } else if (btn.classList.contains("confirm-btn")) {
        completePhieuNhap(id);
        renderPhieuNhapList(adminCurrentPages.nhaphang); // Tải lại
      } else if (btn.classList.contains("delete-btn")) {
        deletePhieuNhap(id);
        renderPhieuNhapList(1); // Tải lại trang 1
      }
    });
  }

  // 4. Quản lý Giá Bán (Bảng và Nút)
  const pageGiaBan = document.getElementById("page-giaban");
  if (pageGiaBan) {
    const bangGiaBanBody = pageGiaBan.querySelector("#bangGiaBan tbody");
    if (bangGiaBanBody) {
      // Dùng "click" (phiên bản đúng)
      bangGiaBanBody.addEventListener("click", function (e) {
        if (e.target.classList.contains("update-price-btn")) {
          const btn = e.target;
          const id = btn.dataset.id;
          if (id) {
            const input = btn.closest('td').querySelector('.gia-ban-input');
            const value = input.value;
            updateSellingPrice(id, value);
            renderGiaBanTable(adminCurrentPages.giaban);
          }
        }
      });
    }
  }

  // 5. Quản lý Đơn Hàng (Bảng và Nút)
  const pageDonHang = document.getElementById("page-donhang");
  if (pageDonHang) {
    document.getElementById("filterDonHangBtn")?.addEventListener("click", () => renderDonHangList(1));
    document.getElementById("resetFilterDonHangBtn")?.addEventListener("click", () => {
      document.getElementById("filterNgayBatDau").value = "";
      document.getElementById("filterNgayKetThuc").value = "";
      document.getElementById("filterTrangThai").value = "";
      renderDonHangList(1);
    });

    const donHangTableBody = pageDonHang.querySelector("#donHangTable tbody");
    if (donHangTableBody) {
      donHangTableBody.addEventListener("click", function (e) {
        const btn = e.target.closest("button.edit-btn");
        if (btn) {
          const orderId = btn.dataset.id;
          const userEmail = btn.dataset.email;
          if (orderId && userEmail) {
            openDonHangModal(orderId, userEmail);
          }
        }
      });
    }
  }

  // 6. Quản lý Tồn Kho (Nút)
  const pageTonKho = document.getElementById("page-tonkho");
  if (pageTonKho) {
    document.getElementById("runTonKhoReportBtn")?.addEventListener("click", runTonKhoReport);
    document.getElementById("runLowStockReportBtn")?.addEventListener("click", runLowStockReport);
    document.getElementById("runNXTReportBtn")?.addEventListener("click", runNXTReport);
  }

  // =================================================================
  // === GÁN SỰ KIỆN CHO CÁC FORM, INPUT, SELECT ===
  // =================================================================

  // 1. Form (Modal)
  const formSP = document.getElementById("formSanPham");
  if (formSP) formSP.addEventListener("submit", saveSanPham); // Sẽ gọi hàm async saveSanPham
  const formPN = document.getElementById("formPhieuNhap");
  if (formPN) {
    formPN.addEventListener("submit", savePhieuNhap);
  }
  const formDH = document.getElementById("formDonHang");
  if (formDH) {
    formDH.addEventListener("submit", saveDonHangStatus); // Sẽ gọi hàm async saveDonHangStatus
  }

  document.getElementById("formChangePassword")?.addEventListener("submit", handleChangePassword);

  const formEditUser = document.getElementById("formEditUser");
  if (formEditUser) {
    formEditUser.addEventListener("submit", saveUserEdit);
  }

  // 2. Nút (Modal)
  document.getElementById("closeSanPhamModalBtn")?.addEventListener("click", closeSanPhamModal);
  document.getElementById("closePhieuNhapModalBtn")?.addEventListener("click", closePhieuNhapModal);
  document.getElementById("addProductToPhieuBtn")?.addEventListener("click", addProductToCurrentPhieu);
  document.getElementById("addCarColorBtn")?.addEventListener("click", addCarColor); // Sẽ gọi hàm async addCarColor
  document.getElementById("closeDonHangModalBtn")?.addEventListener("click", closeDonHangModal);

  document.getElementById("closeChangePassModalBtn")?.addEventListener("click", closeChangePassModal);
  document.getElementById("closeEditUserModalBtn")?.addEventListener("click", closeUserEditModal);

  // (Nút của Modal Lý Do được gán trong file HTML)

  // 3. Select (Dropdown)
  document.getElementById("chonLoai")?.addEventListener("change", () => loadDanhMucPage(true));
  document.getElementById("filterSPtheoDanhMuc")?.addEventListener("change", () => renderSanPham(1));

  document.getElementById("formSPloai")?.addEventListener("change", () => {
    updateFormCategories();
    const loaiId = document.getElementById("formSPloai").value;
    const colorsContainer = document.getElementById("carColorsContainer");
    const featuresContainer = document.getElementById("carFeaturesContainer"); // <-- THÊM

    if (loaiId === 'xe-hoi') {
      colorsContainer.style.display = 'block';
      if (featuresContainer) featuresContainer.style.display = 'block'; // <-- THÊM
    } else {
      colorsContainer.style.display = 'none';
      if (featuresContainer) featuresContainer.style.display = 'none'; // <-- THÊM
    }
  });

  // 4. Input (Tìm kiếm)
  document.getElementById("searchUser")?.addEventListener("keyup", () => renderAdminUsers(1));
  document.getElementById("searchSP")?.addEventListener("keyup", () => renderSanPham(1));
  document.getElementById("searchPhieuNhap")?.addEventListener("keyup", () => renderPhieuNhapList(1));
  document.getElementById("searchGiaBan")?.addEventListener("keyup", () => renderGiaBanTable(1));

  // 5. Modal Quản lý Sản phẩm (Sự kiện nội bộ)
  const carColorsTable = document.getElementById("carColorsTable");
  if (carColorsTable) {
    carColorsTable.addEventListener("click", (e) => {
      const btn = e.target.closest("button.delete-btn");
      if (btn) {
        const index = parseInt(btn.dataset.index);
        if (!isNaN(index)) {
          currentCarTypesList.splice(index, 1); // Xóa khỏi mảng tạm
          renderCarColorsTable(); // Vẽ lại bảng
        }
      }
    });
  }
}

// Hàm tiện ích tạo ID (slug)
function slugify(text) {
  return text.toString().toLowerCase()
    .replace(/\s+/g, '-')       // Thay thế khoảng trắng bằng -
    .replace(/[^\w\-]+/g, '')   // Xóa các ký tự không hợp lệ
    .replace(/\-\-+/g, '-')     // Thay thế nhiều - bằng một -
    .replace(/^-+/, '')         // Cắt bớt - ở đầu
    .replace(/-+$/, '');        // Cắt bớt - ở cuối
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * HÀM PHÂN TRANG TỔNG QUÁT (CHO CẢ CLIENT VÀ ADMIN)
 * containerId - ID của thẻ div (container) chứa các nút phân trang.
 * totalPages - Tổng số trang.
 * currentPage - Trang hiện tại.
 * callback - Hàm sẽ được gọi khi nhấn vào một nút (vd: (page) => createCar(page)).
 * dotTag - (Tùy chọn) Thẻ HTML dùng cho dấu "..." (mặc định: 'span').
 */
function renderPaginationHelper(containerId, totalPages, currentPage, callback, dotTag = 'span') {
  const paginationContainer = document.getElementById(containerId);
  if (!paginationContainer) {
    // console.error("Missing pagination container:", containerId); 
    return;
  }
  paginationContainer.innerHTML = "";
  if (totalPages <= 1) return; // Không cần phân trang nếu chỉ có 1 trang

  const window = 3;
  const wing = 1; // (window - 1) / 2

  let start = Math.max(1, currentPage - wing);
  let end = Math.min(totalPages, currentPage + wing);

  // Điều chỉnh cửa sổ nếu ở gần đầu hoặc cuối
  if (currentPage - wing <= 1) { // Gần đầu
    end = Math.min(totalPages, window);
    start = 1;
  }
  if (currentPage + wing >= totalPages) { // Gần cuối
    start = Math.max(1, totalPages - window + 1);
    end = totalPages;
  }

  // 1. Nút "Trang đầu" (1) và "..."
  if (start > 1) {
    const btn1 = document.createElement("button");
    btn1.textContent = 1;
    btn1.onclick = () => callback(1); // Gọi callback với trang 1
    paginationContainer.appendChild(btn1);

    if (start > 2) {
      const dots1 = document.createElement(dotTag); // Dùng dotTag
      dots1.textContent = "...";
      paginationContainer.appendChild(dots1);
    }
  }

  // 2. Các nút số trong cửa sổ
  for (let i = start; i <= end; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    if (i === currentPage) btn.classList.add("active");
    btn.onclick = () => callback(i); // Gọi callback với trang 'i'
    paginationContainer.appendChild(btn);
  }

  // 3. Nút "Trang cuối" (totalPages) và "..."
  if (end < totalPages) {
    if (end < totalPages - 1) {
      const dots2 = document.createElement(dotTag); // Dùng dotTag
      dots2.textContent = "...";
      paginationContainer.appendChild(dots2);
    }

    const lastBtn = document.createElement("button");
    lastBtn.textContent = totalPages;
    lastBtn.onclick = () => callback(totalPages); // Gọi callback với trang cuối
    paginationContainer.appendChild(lastBtn);
  }
}




// 
// HÀM THAY ĐỔI MẬT KHẨU Ở ADMIN, ĐĂNG NHẬP Ở ADMIN
//
// TÀI KHOẢN ADMIN
function ensureAdminAccount() {
  adminUsers = JSON.parse(localStorage.getItem("users")) || [];

  const adminExists = adminUsers.find((u) => u.email === "adminixs@gmail.com");
  if (!adminExists) {
    adminUsers.unshift({
      hoTen: "Quản trị viên",
      email: "adminixs@gmail.com",
      password: "123456",
      role: "Quản trị viên",
      active: true,
      soDienThoai: "0123456789",
      gioiTinh: "Nam",
      sinhNhat: "-",
      diaChi: "An Dương Vương",
      registerDate: new Date().toLocaleDateString("vi-VN"),
    });
    localStorage.setItem("users", JSON.stringify(adminUsers));
  }
}

function loginAdmin(event) {
  event.preventDefault();

  const email = document.getElementById("dangNhapEmail")?.value.trim();
  const password = document.getElementById("dangNhapPassword")?.value.trim();

  const warn1 = document.getElementById("warn1");
  const warn2 = document.getElementById("warn2");

  if (warn1) warn1.style.display = "none";
  if (warn2) warn2.style.display = "none";

  if (!email || !password) {
    if (warn1) warn1.style.display = "block";
    return;
  }

  ensureAdminAccount();

  adminUsers = JSON.parse(localStorage.getItem("users")) || [];
  const adminUser = adminUsers.find(
    (u) =>
      u.email === email && u.password === password && u.role === "Quản trị viên"
  );

  if (adminUser) {
    localStorage.setItem("isAdminLoggedIn", "true");
    localStorage.setItem("currentAdminUser", JSON.stringify(adminUser));
    document.getElementById("background").style.display = "none";
    document.getElementById("adminC").style.display = "block";

    initAdminPages();

  } else {
    if (warn2) warn2.style.display = "block";
  }
}

function openChangePassModal() {
  document.getElementById("formChangePassword").reset();
  document.getElementById("changePassWarn").style.display = "none";
  document.getElementById("changePasswordModal").style.display = "flex";
}

function closeChangePassModal() {
  document.getElementById("changePasswordModal").style.display = "none";
}

function handleChangePassword(event) {
  event.preventDefault();

  const oldPassword = document.getElementById("oldPassword").value;
  const newPassword = document.getElementById("newPassword").value;
  const confirmNewPassword =
    document.getElementById("confirmNewPassword").value;
  const warnDiv = document.getElementById("changePassWarn");

  const currentAdmin = JSON.parse(localStorage.getItem("currentAdminUser"));
  if (!currentAdmin) {
    showGlobalToast("Lỗi: Không tìm thấy thông tin admin.", true);
    return;
  }

  // 1. Kiểm tra mật khẩu cũ
  if (oldPassword !== currentAdmin.password) {
    warnDiv.innerText = "Mật khẩu cũ không đúng!";
    warnDiv.style.display = "block";
    return;
  }

  // 2. Kiểm tra mật khẩu mới
  if (newPassword.length < 6) {
    warnDiv.innerText = "Mật khẩu mới phải có ít nhất 6 ký tự.";
    warnDiv.style.display = "block";
    return;
  }

  if (newPassword !== confirmNewPassword) {
    warnDiv.innerText = "Mật khẩu mới không khớp!";
    warnDiv.style.display = "block";
    return;
  }

  // 3. Cập nhật mật khẩu
  // Cập nhật trong currentAdminUser
  currentAdmin.password = newPassword;
  localStorage.setItem("currentAdminUser", JSON.stringify(currentAdmin));

  // Cập nhật trong mảng 'users'
  let users = JSON.parse(localStorage.getItem("users")) || [];
  const userIndex = users.findIndex((u) => u.email === currentAdmin.email);
  if (userIndex > -1) {
    users[userIndex].password = newPassword;
    localStorage.setItem("users", JSON.stringify(users));
  }

  showGlobalToast("Đổi mật khẩu thành công!", false);
  closeChangePassModal();
}




// 
// HÀM QUẢN LÝ NGƯỜI DÙNG
//
function renderAdminUsers(page = 1) {
  adminCurrentPages.nguoidung = page; // Cập nhật trang hiện tại

  const tableBody = document.querySelector("#userTable tbody");
  if (!tableBody) return;

  const searchKeyword =
    document.getElementById("searchUser")?.value.toLowerCase().trim() || "";
  let usersToRender = adminUsers;

  if (searchKeyword) {
    usersToRender = adminUsers.filter(
      (user) =>
        (user.hoTen && // <-- SỬA LỖI Ở ĐÂY
          user.hoTen.toLowerCase().includes(searchKeyword)) ||
        (user.email && user.email.toLowerCase().includes(searchKeyword))
    );
  }

  const allOrdersByEmail = JSON.parse(localStorage.getItem("orders")) || {};

  if (usersToRender.length === 0) {
    const colSpan = 12; // SỬA SỐ NÀY (TỪ 11 LÊN 12)
    tableBody.innerHTML = `<tr><td colspan="${colSpan}" style="text-align: center; padding: 20px;">Không tồn tại người dùng mà bạn muốn kiếm.</td></tr>`;
    renderPaginationHelper("nguoidung-pagination", 0, 1, () => { }); // Xóa phân trang
    renderUserStats();
    return;
  }

  // Phân trang
  const totalPages = Math.ceil(usersToRender.length / ADMIN_PER_PAGE);
  const paginatedUsers = usersToRender.slice(
    (page - 1) * ADMIN_PER_PAGE,
    page * ADMIN_PER_PAGE
  );

  tableBody.innerHTML = ""; // Xóa bảng cũ

  paginatedUsers.forEach((user) => {
    const formattedPhone = formatAdminPhone(user.soDienThoai);

    const userOrders = allOrdersByEmail[user.email] || [];
    let successfulOrders = 0;
    let cancelledOrders = 0;
    userOrders.forEach((order) => {
      if (
        order.status === "Đã giao thành công" ||
        order.status === "Đang giao hàng"
      ) {
        successfulOrders++;
      } else if (order.status === "Đã hủy") {
        cancelledOrders++;
      }
    });

    const isAdmin = user.role === "Quản trị viên";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${user.hoTen || "Chưa có"}</td>
      <td>${user.email}</td>
      <td>${user.gioiTinh || "Khác"}</td> <td>${formattedPhone}</td>
      <td>${user.diaChi || "Chưa có"}</td>
      <td>${user.role || "Khách hàng"}</td>

      <td style="color: ${isAdmin ? "black" : "green"}; font-weight: 600;">
        ${isAdmin ? "-" : successfulOrders}
      </td>
      <td style="color: ${isAdmin ? "black" : "red"}; font-weight: 600;">
        ${isAdmin ? "-" : cancelledOrders}
      </td>
      
      <td>${"*".repeat(user.password.length)}</td>
      <td><span class="${user.active ? "active" : "locked"}">${user.active ? "Hoạt động" : "Bị khóa"
      }</span></td>
      <td>${user.registerDate || "Chưa có"}</td>
      <td>
        <button class="edit-btn" data-email="${user.email}">Sửa</button>
        
        <button class="lock-btn" data-email="${user.email}">${user.active ? "Khóa" : "Mở"
      }</button>
        <button class="delete-btn" data-email="${user.email}">Xóa</button>
        <button class="reset-btn" data-email="${user.email
      }">Reset mật khẩu</button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  renderUserStats();

  // Vẽ phân trang
  renderPaginationHelper("nguoidung-pagination", totalPages, page, (p) =>
    renderAdminUsers(p)
  );
}

function renderUserStats() {
  const statsDiv = document.getElementById("user-stats");
  if (!statsDiv) return;

  const total = adminUsers.length;
  const active = adminUsers.filter((u) => u.active).length;
  const locked = total - active;

  // Thêm: Tính toán thống kê giới tính
  const genderStats = adminUsers.reduce((acc, user) => {
    const gioiTinh = user.gioiTinh;
    if (gioiTinh === "Nam") {
      acc.nam++;
    } else if (gioiTinh === "Nữ") {
      acc.nu++;
    } else {
      // Bao gồm "Khác" và các trường hợp rỗng/không xác định
      acc.khac++;
    }
    return acc;
  }, { nam: 0, nu: 0, khac: 0 });

  // Cập nhật HTML
  statsDiv.innerHTML = `
    <div style="margin-bottom: 0.8vh;">
      <strong> Tổng: ${total}</strong> |
      <span style="color:green">🟢 Hoạt động: ${active}</span> |
      <span style="color:red">🔴 Bị khóa: ${locked}</span>
    </div>
    <div>
      <strong style="font-weight: 600;">Giới tính:</strong> 
      <span style="color: #007bff;">Nam: ${genderStats.nam}</span> |
      <span style="color: #e83e8c;">Nữ: ${genderStats.nu}</span> |
      <span style="color: #6c757d;">Khác: ${genderStats.khac}</span>
    </div>
  `;
}

// HÀM CHỈNH SỬA THÔNG TIN NGƯỜI DÙNG
function openUserEditModal(email) {
  const user = adminUsers.find((u) => u.email === email);
  if (!user) {
    showGlobalToast("Không tìm thấy người dùng!", true);
    return;
  }

  // Điền thông tin vào form
  document.getElementById("editUserEmail").value = user.email;
  document.getElementById("editUserHoTen").value = user.hoTen || "";
  document.getElementById("editUserGioiTinh").value = user.gioiTinh || "Khác"; // THÊM DÒNG NÀY
  document.getElementById("editUserSoDienThoai").value = user.soDienThoai || "";
  document.getElementById("editUserDiaChi").value = user.diaChi || "";
  document.getElementById("editUserRole").value = user.role || "Khách hàng";

  // Hiển thị modal
  document.getElementById("editUserModal").style.display = "flex";
}

// HÀM ĐÓNG CHỈNH SỬA THÔNG TIN 
function closeUserEditModal() {
  document.getElementById("editUserModal").style.display = "none";
}

// HÀM LƯU THÔNG TIN CHỈNH SỬA KHÁCH HÀNG
function saveUserEdit(event) {
  event.preventDefault();

  const email = document.getElementById("editUserEmail").value;
  const newHoTen = document.getElementById("editUserHoTen").value.trim();
  const newGioiTinh = document.getElementById("editUserGioiTinh").value; // THÊM DÒNG NÀY
  const newSoDienThoai = document.getElementById("editUserSoDienThoai").value.trim();
  const newDiaChi = document.getElementById("editUserDiaChi").value.trim();
  const newRole = document.getElementById("editUserRole").value;

  const userIndex = adminUsers.findIndex((u) => u.email === email);
  if (userIndex === -1) {
    showGlobalToast("Lỗi: Không tìm thấy người dùng để cập nhật!", true);
    return;
  }

  // Cập nhật thông tin trong mảng
  adminUsers[userIndex].hoTen = newHoTen;
  adminUsers[userIndex].gioiTinh = newGioiTinh; // THÊM DÒNG NÀY
  adminUsers[userIndex].soDienThoai = newSoDienThoai;
  adminUsers[userIndex].diaChi = newDiaChi;
  adminUsers[userIndex].role = newRole;

  // Lưu vào localStorage
  localStorage.setItem("users", JSON.stringify(adminUsers));

  showGlobalToast("Cập nhật thông tin thành công!", false);
  closeUserEditModal();
  renderAdminUsers(adminCurrentPages.nguoidung); // Tải lại trang hiện tại
}

function initUserManagement() {
  const tableBody = document.querySelector("#userTable tbody");
  if (!tableBody) return;

  const userPage = document.getElementById("page-nguoidung");
  if (userPage && !document.getElementById("user-stats")) {
    const statsDiv = document.createElement("div");
    statsDiv.id = "user-stats";
    statsDiv.style.margin = "2vh 0";
    statsDiv.style.padding = "2.5vw";
    statsDiv.style.background = "#f5f5ff";
    statsDiv.style.borderRadius = "1.5vw";
    userPage.insertBefore(statsDiv, document.querySelector(".form-container"));
  }

  adminUsers = JSON.parse(localStorage.getItem("users")) || [];
  ensureAdminAccount();
  renderAdminUsers(1);
}

function formatAdminPhone(soDienThoai) {
  return soDienThoai || "Chưa có";
}




// 
// HÀM QUẢN LÝ LOẠI SẢN PHẨM
//
function renderLoaiSP(page = 1) {
  adminCurrentPages.loaisp = page;
  adminProductTypes = JSON.parse(localStorage.getItem("productTypes")) || {};
  const tableBody = document.querySelector("#bangLoaiSP tbody");
  if (!tableBody) return;

  const allTypes = Object.values(adminProductTypes);

  // Phân trang
  const totalPages = Math.ceil(allTypes.length / ADMIN_PER_PAGE);
  const paginatedTypes = allTypes.slice(
    (page - 1) * ADMIN_PER_PAGE,
    page * ADMIN_PER_PAGE
  );

  tableBody.innerHTML = "";
  paginatedTypes.forEach((type) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${type.id}</td>
      <td>${type.name}</td>
      <td><span class="${type.active ? "active" : "locked"}">${type.active ? "Hoạt động" : "Tạm ẩn"
      }</span></td>
      <td>
        <button class="edit-btn" data-id="${type.id}">Sửa</button>
        <button class="lock-btn" data-id="${type.id}">${type.active ? "Ẩn" : "Hiện"
      }</button>
        <button class="delete-btn" data-id="${type.id}">Xóa</button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  renderPaginationHelper("loaisp-pagination", totalPages, page, (p) =>
    renderLoaiSP(p)
  );
}

function themLoaiSP() {
  const nameInput = document.getElementById("tenLoaiSP");
  const name = nameInput.value.trim();
  if (!name) {
    showGlobalToast("Vui lòng nhập tên loại sản phẩm!", true);
    return;
  }

  const id = slugify(name);
  if (adminProductTypes[id]) {
    showGlobalToast("Loại sản phẩm này đã tồn tại!", true);
    return;
  }

  adminProductTypes[id] = {
    id: id,
    name: name,
    description: name,
    categories: [],
    active: true,
    productCount: 0,
  };

  localStorage.setItem("productTypes", JSON.stringify(adminProductTypes));
  renderLoaiSP();
  renderGiaBanSettings();
  nameInput.value = "";
}

function suaLoaiSP(id) {
  const newName = prompt(
    "Nhập tên mới cho loại sản phẩm:",
    adminProductTypes[id].name
  );
  if (newName && newName.trim() !== "") {
    adminProductTypes[id].name = newName.trim();
    adminProductTypes[id].description = newName.trim(); // Cập nhật cả description
    localStorage.setItem("productTypes", JSON.stringify(adminProductTypes));
    renderLoaiSP();
  }
}

function toggleLoaiSP(id) {
  adminProductTypes[id].active = !adminProductTypes[id].active;
  localStorage.setItem("productTypes", JSON.stringify(adminProductTypes));
  renderLoaiSP();
}

async function xoaLoaiSP(id) {
  if (["xe-hoi", "phu-tung", "phu-kien", "dau-nhon"].includes(id)) {
    showGlobalToast("Không thể xóa loại sản phẩm gốc!", true);
    return;
  }

  const userConfirmed = await showConfirmModal(
    `Bạn có chắc muốn xóa loại sản phẩm "${adminProductTypes[id].name}"?`
  );
  if(userConfirmed){
    delete adminProductTypes[id];
    localStorage.setItem("productTypes", JSON.stringify(adminProductTypes));

    profitMargins = JSON.parse(localStorage.getItem("profitMargins")) || {
      byType: {},
      byProduct: {},
    };
    if (profitMargins.byType && profitMargins.byType[id]) {
      delete profitMargins.byType[id];
      localStorage.setItem("profitMargins", JSON.stringify(profitMargins));
    }

    renderLoaiSP();
    renderGiaBanSettings(); // <-- THÊM DÒNG NÀY
  }
}




// 
// HÀM QUẢN LÝ DANH MỤC SẢN PHẨM
//
function loadDanhMucPage(resetPages = false) {
  adminProductTypes = JSON.parse(localStorage.getItem("productTypes")) || {};
  const selectLoai = document.getElementById("chonLoai");
  if (!selectLoai) return;

  if (selectLoai.options.length <= 1) {
    const currentVal = selectLoai.value;
    selectLoai.innerHTML = `<option value="">-- Chọn loại sản phẩm --</option>`;
    Object.values(adminProductTypes).forEach((type) => {
      selectLoai.innerHTML += `<option value="${type.id}">${type.name}</option>`;
    });
    selectLoai.value = currentVal;
  }

  const catPage = resetPages ? 1 : adminCurrentPages.danhmuc;
  const spPage = resetPages ? 1 : adminCurrentPages.sanpham;
  renderCategoryTable(catPage);
  renderSanPham(spPage);

  loadSPFilters(); // Nạp bộ lọc sản phẩm
}

function renderCategoryTable(page = 1) {
  adminCurrentPages.danhmuc = page;
  const selectLoai = document.getElementById("chonLoai");
  const tableBody = document.querySelector("#bangDanhMuc tbody");
  if (!selectLoai || !tableBody) return;

  const loaiId = selectLoai.value;
  tableBody.innerHTML = "";
  let categories = [];

  if (loaiId && adminProductTypes[loaiId]) {
    categories = adminProductTypes[loaiId].categories || [];
  }

  // Phân trang
  const totalPages = Math.ceil(categories.length / ADMIN_PER_PAGE);
  const paginatedCats = categories.slice(
    (page - 1) * ADMIN_PER_PAGE,
    page * ADMIN_PER_PAGE
  );

  paginatedCats.forEach((catId) => {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${catId}</td>
        <td>${catId.replace(/-/g, " ")}</td>
        <td>${adminProductTypes[loaiId].name}</td>
        <td>
          <button class="delete-btn" data-loaiid="${loaiId}" data-catid="${catId}">Xóa</button>
        </td>
      `;
    tableBody.appendChild(row);
  });

  // Vẽ phân trang
  renderPaginationHelper("danhmuc-pagination", totalPages, page, (p) =>
    renderCategoryTable(p)
  );
}

function themDanhMucSP() {
  const loaiId = document.getElementById("chonLoai").value;
  const nameInput = document.getElementById("tenDanhMuc");
  const name = nameInput.value.trim();

  if (!loaiId) {
    showGlobalToast("Vui lòng chọn một loại sản phẩm!", true);
    return;
  }
  if (!name) {
    showGlobalToast("Vui lòng nhập tên danh mục!", true);
    return;
  }

  const catId = slugify(name);
  if (adminProductTypes[loaiId].categories.includes(catId)) {
    showGlobalToast("Danh mục này đã tồn tại trong loại sản phẩm này!", true);
    return;
  }

  adminProductTypes[loaiId].categories.push(catId);
  localStorage.setItem("productTypes", JSON.stringify(adminProductTypes));
  if (typeof setupTabsAndFilters === 'function') {
    setupTabsAndFilters();
  }

  renderCategoryTable(); // Tải lại bảng danh mục
  loadSPFilters(); // Tải lại bộ lọc sản phẩm
  nameInput.value = "";
}

async function xoaDanhMucSP(loaiId, catId) {
  const userConfirmed = await showConfirmModal(`Bạn có chắc muốn xóa danh mục "${catId}"?`);
  if (userConfirmed) {
    const index = adminProductTypes[loaiId].categories.indexOf(catId);
    if (index > -1) {
      adminProductTypes[loaiId].categories.splice(index, 1);
      localStorage.setItem("productTypes", JSON.stringify(adminProductTypes));
      renderCategoryTable();
      loadSPFilters();
    }
  }
}




// 
// HÀM QUẢN LÝ SẢN PHẨM
//
function renderSanPham(page = 1) {
  adminCurrentPages.sanpham = page;
  const tableBody = document.querySelector("#bangSanPham tbody");
  if (!tableBody) return;

  const filterLoai = document.getElementById("chonLoai")?.value;
  const filterDanhMuc = document.getElementById("filterSPtheoDanhMuc")?.value;
  const searchKeyword = document
    .getElementById("searchSP")
    ?.value.toLowerCase();

  tableBody.innerHTML = "";
  let productList = Object.values(allProducts);

  // Áp dụng bộ lọc
  if (filterLoai) {
    productList = productList.filter((p) => p.type === filterLoai);
  }
  if (filterDanhMuc) {
    productList = productList.filter((p) => p.category === filterDanhMuc);
  }
  if (searchKeyword) {
    productList = productList.filter(
      (p) =>
        p.name.toLowerCase().includes(searchKeyword) ||
        p.code.toLowerCase().includes(searchKeyword)
    );
  }

  if (productList.length === 0) {
    const colSpan = 7; // ID, Tên, Ảnh, Giá, Danh mục, Trạng thái, Hành động
    tableBody.innerHTML = `<tr><td colspan="${colSpan}" style="text-align: center; padding: 20px;">Không tồn tại sản phẩm mà bạn muốn kiếm.</td></tr>`;
    renderPaginationHelper("sanpham-pagination", 0, 1, () => { }); // Xóa phân trang
    return;
  }

  // Phân trang
  const totalPages = Math.ceil(productList.length / ADMIN_PER_PAGE);
  const paginatedProducts = productList.slice(
    (page - 1) * ADMIN_PER_PAGE,
    page * ADMIN_PER_PAGE
  );

  paginatedProducts.forEach((p) => {
    const row = document.createElement("tr");
    row.innerHTML = `
          <td>${p.id}</td>
          <td>${p.name}</td>
          <td><img src="${p.image}" alt="${p.name
      }" style="width: 15vw; border-radius: 1vw;"></td>
          <td>${p.price}</td>
          <td>${p.category}</td>
          <td><span class="${p.active ? "active" : "locked"}">${p.active ? "Hoạt động" : "Tạm ẩn"
      }</span></td>
          <td>
            <button class="edit-btn" data-id="${p.id}">Sửa</button>
            <button class="lock-btn" data-id="${p.id}">${p.active ? "Ẩn" : "Hiện"
      }</button>
            <button class="delete-btn" data-id="${p.id}">Xóa</button>
          </td>
        `;
    tableBody.appendChild(row);
  });

  // Vẽ phân trang
  renderPaginationHelper("sanpham-pagination", totalPages, page, (p) =>
    renderSanPham(p)
  );
}

function loadSPFilters() {
  adminProductTypes = JSON.parse(localStorage.getItem("productTypes")) || {};
  const filterLoai = document.getElementById("chonLoai")?.value; // Lấy loại đang chọn
  const filterDanhMuc = document.getElementById("filterSPtheoDanhMuc");

  if (filterDanhMuc) {
    const currentVal = filterDanhMuc.value; // Giữ giá trị đang chọn
    filterDanhMuc.innerHTML = `<option value="">-- Lọc theo danh mục con --</option>`; // Reset

    if (filterLoai && adminProductTypes[filterLoai]) {
      adminProductTypes[filterLoai].categories.forEach((cat) => {
        filterDanhMuc.innerHTML += `<option value="${cat}">${cat}</option>`;
      });
    }
    filterDanhMuc.value = currentVal; // Khôi phục giá trị
  }
}

// MỞ MODAL (HỘP THOẠI) THÊM/SỬA
function openSanPhamModal() {
  // 1. Reset tất cả input, select, textarea... trong form
  document.getElementById("formSanPham").reset();
  document.getElementById("modalTitle").innerText = "Thêm sản phẩm mới";
  document.getElementById("editProductId").value = "";
  document.getElementById("formSPma").disabled = false;
  document.getElementById("imagePreview").src = "";
  document.getElementById("imagePreview").style.display = "none";

  // 4. Nạp Loại và Danh mục cho form
  const formLoai = document.getElementById("formSPloai");
  adminProductTypes = JSON.parse(localStorage.getItem("productTypes")) || {};
  formLoai.innerHTML = `<option value="">-- Chọn loại --</option>`;
  Object.values(adminProductTypes).forEach(type => {
    formLoai.innerHTML += `<option value="${type.id}">${type.name}</option>`;
  });

  // Tự động chọn Loại sản phẩm nếu đang ở tab đó
  const currentLoai = document.getElementById("chonLoai")?.value;
  if (currentLoai) {
    formLoai.value = currentLoai;
  }

  updateFormCategories(); // Cập nhật danh mục con

  // 5. Reset danh sách màu xe
  currentCarTypesList = [];
  renderCarColorsTable();
  document.getElementById("carColorsContainer").style.display = "none";
  document.getElementById("carFeaturesContainer").style.display = "none";

  // 6. Hiển thị modal
  document.getElementById("sanPhamModal").style.display = "flex";
}

function updateFormCategories() {
  const loaiId = document.getElementById("formSPloai").value;
  const formDanhMuc = document.getElementById("formSPdanhMuc");

  formDanhMuc.innerHTML = `<option value="">-- Chọn danh mục --</option>`;
  if (loaiId && adminProductTypes[loaiId]) {
    adminProductTypes[loaiId].categories.forEach((cat) => {
      formDanhMuc.innerHTML += `<option value="${cat}">${cat}</option>`;
    });
  }
}

function closeSanPhamModal() {
  document.getElementById("sanPhamModal").style.display = "none";
}

function renderCarColorsTable() {
  const tableBody = document.querySelector("#carColorsTable tbody");
  if (!tableBody) return;

  tableBody.innerHTML = "";
  currentCarTypesList.forEach((type, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td style="padding: 1.5vw;">${type.color_text}</td>
      <td style="padding: 1.5vw;">${type.color}</td>
      <td style="padding: 1.5vw;"><img src="${type.src}" style="width: 15vw; border-radius: 1vw;"></td>
      <td style="text-align: center;">
        <button type="button" class="delete-btn" data-index="${index}">Xóa</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

async function addCarColor() {
  const nameInput = document.getElementById("carColorNameInput");
  const codeInput = document.getElementById("carColorCodeInput");
  const imageInput = document.getElementById("carColorImageInput"); // Đây là <input type="file">

  const colorName = nameInput.value.trim();
  const colorCode = codeInput.value.trim();

  if (!colorName || !colorCode || imageInput.files.length === 0) {
    showGlobalToast("Vui lòng nhập đủ Tên màu, Mã màu và Chọn một hình ảnh.", true);
    return;
  }

  // Đọc file ảnh được upload
  const imageUrl = await readFileAsDataURL(imageInput.files[0]);

  currentCarTypesList.push({
    src: imageUrl, // Lưu Data URL
    color: colorCode,
    color_text: colorName,
  });

  renderCarColorsTable(); // Vẽ lại bảng

  // Xóa input
  nameInput.value = "";
  codeInput.value = "";
  imageInput.value = ""; // Reset file input
}

async function saveSanPham(event) {
  event.preventDefault();

  const editId = document.getElementById("editProductId").value;
  const id = document.getElementById("formSPma").value.trim();
  const type = document.getElementById("formSPloai").value;

  if (!id) {
    showGlobalToast("Vui lòng nhập Mã sản phẩm!", true);
    return;
  }

  if (!editId && allProducts[id]) {
    showGlobalToast("Mã sản phẩm này đã tồn tại! Vui lòng chọn mã khác.", true);
    return;
  }

  // === LOGIC LẤY ẢNH MỚI ===
  let imagePath = ""; // Biến để lưu Data URL (Base64)
  const fileInput = document.getElementById("formSPhinh");

  if (fileInput.files.length > 0) {
    // 1. Nếu người dùng UPLOAD file mới
    imagePath = await readFileAsDataURL(fileInput.files[0]);
  } else if (editId && allProducts[editId]) {
    // 2. Nếu người dùng SỬA mà KHÔNG upload file mới
    imagePath = allProducts[editId].image; // Giữ ảnh cũ (đã là Data URL)
  } else {
    // 3. Nếu người dùng THÊM MỚI mà KHÔNG upload file
    showGlobalToast("Vui lòng chọn một hình ảnh chính cho sản phẩm!", true);
    return;
  }
  // === KẾT THÚC LOGIC LẤY ẢNH ===

  const name = document.getElementById("formSPten").value;

  const rawPrice = document.getElementById("formSPgia").value;
  const priceValue = parseInt(rawPrice.replace(/[^\d]/g, "")) || 0;
  const price = priceValue.toLocaleString("vi-VN") + " VNĐ";

  const image = imagePath; // DÙNG BIẾN MỚI (Data URL)

  const category = document.getElementById("formSPdanhMuc").value;
  const description = document.getElementById("formSPmota").value;

  const product = {
    id: id,
    code: (type === 'xe-hoi') ? id.replace('car', '') : id,
    name: name,
    price: price,
    image: image,
    description: description,
    type: type,
    category: category,
    active: editId ? allProducts[editId].active : true,
    originalData: {}
  };

  if (type === 'xe-hoi') {
    const specsList = description.split('\n'); // Lấy specs từ 'mota'

    // Lấy features từ textarea mới
    const featuresString = document.getElementById("formSPtinhNang").value;
    const featuresList = featuresString.split('\n').filter(f => f.trim() !== ''); // Lọc bỏ dòng trống

    let typesList = [...currentCarTypesList];
    // ... (logic kiểm tra typesList.length === 0 ...) ...
    if (typesList.length === 0) {
      typesList.push({ src: image, color: "#cccccc", color_text: "Mặc định" });
    }

    product.originalData = {
      name: name,
      price: price,
      image: image,
      specs: specsList,     // <--- LƯU SPECS
      features: featuresList, // <--- LƯU FEATURES
      types: typesList
    };

  } else {
    // Đối với các loại khác, chỉ lưu originalData đơn giản
    product.originalData = {
      code: id,
      name: name,
      price: price,
      image: image,
      description: description // (description là đủ)
    };
  }

  // Xóa sản phẩm cũ nếu đổi ID (Mã SP)
  if (editId && editId !== id) {
    delete allProducts[editId];
  }

  allProducts[id] = product;
  localStorage.setItem('allProducts', JSON.stringify(allProducts));
  updateAppDataFromAllProducts();

  showGlobalToast(editId ? "Cập nhật sản phẩm thành công!" : "Thêm sản phẩm thành công!", false);
  closeSanPhamModal();
  renderSanPham(); // Tải lại bảng sản phẩm
}

function editSanPham(id) {
  const product = allProducts[id];
  if (!product) return;

  document.getElementById("modalTitle").innerText = "Sửa sản phẩm";
  document.getElementById("editProductId").value = id;

  // Nạp thông tin Loại và Danh mục (Đã đúng)
  const formLoai = document.getElementById("formSPloai");
  formLoai.innerHTML = `<option value="">-- Chọn loại --</option>`;
  Object.values(adminProductTypes).forEach(type => {
    formLoai.innerHTML += `<option value="${type.id}">${type.name}</option>`;
  });
  formLoai.value = product.type;

  updateFormCategories();
  document.getElementById("formSPdanhMuc").value = product.category;

  // Nạp thông tin sản phẩm (Đã đúng)
  document.getElementById("formSPma").value = product.id;
  document.getElementById("formSPma").disabled = true; // KHÔNG cho sửa ID (Mã)
  document.getElementById("formSPten").value = product.name;
  const priceValue = parseInt(product.price.replace(/[^\d]/g, "")) || 0;
  document.getElementById("formSPgia").value = priceValue;
  document.getElementById("formSPmota").value = product.description || "";

  // === PHẦN XỬ LÝ ẢNH (ĐÃ SỬA) ===

  // 1. Reset ô <input type="file">.
  //    Điều này đảm bảo sự kiện "change" sẽ kích hoạt ngay cả khi bạn chọn lại file cũ.
  document.getElementById("formSPhinh").value = "";

  // 2. Lấy ảnh (Data URL) từ sản phẩm và hiển thị nó trong <img> xem trước.
  const imagePreview = document.getElementById("imagePreview");
  if (product.image) {
    imagePreview.src = product.image; // Gán Data URL cho thẻ <img>
    imagePreview.style.display = "block"; // Hiển thị ảnh
  } else {
    imagePreview.style.display = "none"; // Ẩn nếu không có ảnh
  }

  const featuresContainer = document.getElementById("carFeaturesContainer");
  const featuresTextarea = document.getElementById("formSPtinhNang");
  const colorsContainer = document.getElementById("carColorsContainer");

  if (product.type === 'xe-hoi') {
    // Nạp Màu
    currentCarTypesList = JSON.parse(JSON.stringify(product.originalData.types || []));
    colorsContainer.style.display = "block";

    // Nạp Tính năng
    featuresContainer.style.display = "block";
    featuresTextarea.value = (product.originalData.features || []).join('\n'); // Tải features

  } else {
    // Ẩn nếu không phải xe hơi
    currentCarTypesList = [];
    colorsContainer.style.display = "none";
    featuresContainer.style.display = "none";
    featuresTextarea.value = ""; // Xóa dữ liệu
  }
  renderCarColorsTable();
  // === KẾT THÚC SỬA ===

  document.getElementById("sanPhamModal").style.display = "flex";
}

// XÓA SẢN PHẨM
async function deleteSanPham(id) {
  const userConfirmed = await showConfirmModal(
    `Bạn có chắc muốn XÓA vĩnh viễn sản phẩm "${allProducts[id].name}"? <br><strong style='color:red;'>Hành động này không thể hoàn tác!</strong>`
  );
  if (userConfirmed) {
    delete allProducts[id];
    localStorage.setItem('allProducts', JSON.stringify(allProducts));
    if (typeof setupTabsAndFilters === 'function') {
      setupTabsAndFilters();
    }
    updateAppDataFromAllProducts();
    renderSanPham();
  }
}

// ẨN / HIỆN SẢN PHẨM
function toggleSanPhamActive(id) {
  allProducts[id].active = !allProducts[id].active;
  localStorage.setItem("allProducts", JSON.stringify(allProducts));
  renderSanPham();
}

// HÀM ĐỒNG BỘ: Cập nhật appData từ allProducts (QUAN TRỌNG)
function updateAppDataFromAllProducts() {
  const newAppData = {
    cars: {},
    phuTungData: [],
    phuKienData: [],
    dauNhonData: [],
  };

  Object.values(allProducts).forEach((p) => {
    switch (p.type) {
      case "xe-hoi":
        newAppData.cars[p.code] = p.originalData;
        break;
      case "phu-tung":
        newAppData.phuTungData.push(p.originalData);
        break;
      case "phu-kien":
        newAppData.phuKienData.push(p.originalData);
        break;
      case "dau-nhon":
        newAppData.dauNhonData.push(p.originalData);
        break;
    }
  });

  localStorage.setItem("appData", JSON.stringify(newAppData));

  currentCars = newAppData.cars;
  currentPhuTungData = newAppData.phuTungData;
  currentPhuKienData = newAppData.phuKienData;
  currentDauNhonData = newAppData.dauNhonData;
}




// 
// HÀM QUẢN LÝ PHIẾU NHẬP HÀNG
//
// Nạp trang
function loadPhieuNhapPage() {
  renderPhieuNhapList(1);
}

// Hiển thị danh sách phiếu nhập
function renderPhieuNhapList(page = 1) {
  adminCurrentPages.nhaphang = page;
  const tableBody = document.querySelector("#phieuNhapTable tbody");
  if (!tableBody) return;

  phieuNhapHang = JSON.parse(localStorage.getItem("phieuNhapHang")) || [];
  const searchKeyword = document
    .getElementById("searchPhieuNhap")
    ?.value.toLowerCase();

  let listToRender = phieuNhapHang;

  if (searchKeyword) {
    listToRender = phieuNhapHang.filter((p) =>
      p.id.toLowerCase().includes(searchKeyword)
    );
  }

  if (listToRender.length === 0) {
    const colSpan = 6; // Mã, Ngày, SL, Tổng tiền, Trạng thái, Hành động
    tableBody.innerHTML = `<tr><td colspan="${colSpan}" style="text-align: center; padding: 20px;">Không tồn tại phiếu nhập mà bạn muốn kiếm.</td></tr>`;
    renderPaginationHelper("nhaphang-pagination", 0, 1, () => { }); // Xóa phân trang
    return; // Dừng
  }

  // Sắp xếp (mới nhất lên đầu)
  listToRender.sort(
    (a, b) => new Date(b.ngayNhap).getTime() - new Date(a.ngayNhap).getTime()
  );

  // Phân trang
  const totalPages = Math.ceil(listToRender.length / ADMIN_PER_PAGE);
  const paginatedPhieu = listToRender.slice(
    (page - 1) * ADMIN_PER_PAGE,
    page * ADMIN_PER_PAGE
  );

  tableBody.innerHTML = "";
  paginatedPhieu.forEach((phieu) => {
    const tongTien = phieu.products.reduce(
      (total, prod) => total + prod.giaNhap * prod.soLuong,
      0
    );
    const soLuongSP = phieu.products.reduce(
      (total, prod) => total + prod.soLuong,
      0
    );
    const isCompleted = phieu.status === "completed";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${phieu.id}</td>
      <td>${phieu.ngayNhap}</td>
      <td>${soLuongSP}</td>
      <td>${tongTien.toLocaleString("vi-VN")} VNĐ</td>
      <td>
        <span class="${isCompleted ? "active" : "locked"}" style="color: ${isCompleted ? "green" : "orange"
      };">
          ${isCompleted ? "Đã hoàn thành" : "Đang xử lý"}
        </span>
      </td>
      <td>
        <button class="edit-btn" data-id="${phieu.id}" ${isCompleted ? "disabled" : ""
      }>Sửa</button>
        <button class="confirm-btn" data-id="${phieu.id
      }" style="background-color: #28a745;" ${isCompleted ? "disabled" : ""
      }>✓ Hoàn thành</button>
        <button class="delete-btn" data-id="${phieu.id}" ${isCompleted ? "disabled" : ""
      }>Xóa</button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  // Vẽ phân trang
  renderPaginationHelper("nhaphang-pagination", totalPages, page, (p) =>
    renderPhieuNhapList(p)
  );
}

// Mở Modal phiếu nhập (Thêm mới hoặc Sửa)
function openPhieuNhapModal(id = null) {
  document.getElementById("formPhieuNhap").reset();
  currentPhieuNhapProducts = []; // Reset giỏ hàng tạm

  loadPhieuNhapProductSelect(); // Nạp danh sách sản phẩm

  if (id) {
    // Chế độ Sửa
    const phieu = phieuNhapHang.find((p) => p.id === id);
    if (!phieu) {
      showGlobalToast("Không tìm thấy phiếu!", true);
      return;
    }
    if (phieu.status === "completed") {
      showGlobalToast("Phiếu đã hoàn thành, không thể sửa!", true);
      return;
    }
    document.getElementById("phieuNhapModalTitle").innerText =
      "Sửa phiếu nhập hàng";
    document.getElementById("editPhieuNhapId").value = id;
    document.getElementById("phieuNhapNgay").value = phieu.ngayNhap;
    currentPhieuNhapProducts = [...phieu.products]; // Load sản phẩm cũ vào giỏ hàng tạm
  } else {
    // Chế độ Thêm mới
    document.getElementById("phieuNhapModalTitle").innerText =
      "Tạo phiếu nhập mới";
    document.getElementById("editPhieuNhapId").value = "";
    document.getElementById("phieuNhapNgay").value = new Date()
      .toISOString()
      .split("T")[0]; // Gợi ý ngày hôm nay
  }

  renderCurrentPhieuProducts(); // Hiển thị sản phẩm trong giỏ hàng tạm
  document.getElementById("phieuNhapModal").style.display = "flex";
}

// Nạp danh sách sản phẩm vào datalist
function loadPhieuNhapProductSelect() {
  const loaiSelect = document.getElementById("phieuNhapLoaiSelect");
  const danhMucSelect = document.getElementById("phieuNhapDanhMucSelect");
  const productSelect = document.getElementById("phieuNhapProductSelect");

  if (!loaiSelect || !danhMucSelect || !productSelect) return;

  // 1. Reset tất cả
  loaiSelect.innerHTML = '<option value="">-- 1. Chọn loại --</option>';
  danhMucSelect.innerHTML = '<option value="">-- 2. Chọn loại trước --</option>';
  danhMucSelect.disabled = true;
  productSelect.innerHTML = '<option value="">-- 3. Chọn danh mục trước --</option>';
  productSelect.disabled = true;

  // 2. Nạp Loại SP (Types)
  adminProductTypes = JSON.parse(localStorage.getItem("productTypes")) || {};
  Object.values(adminProductTypes).forEach((type) => {
    if (type.active) { // Chỉ hiển thị loại active
      loaiSelect.innerHTML += `<option value="${type.id}">${type.name}</option>`;
    }
  });

  // 3. Gán sự kiện cho Loại SP
  loaiSelect.onchange = () => {
    const loaiId = loaiSelect.value;

    // Reset/disable 2 dropdown con
    danhMucSelect.innerHTML = '<option value="">-- 2. Chọn danh mục --</option>';
    danhMucSelect.disabled = true;
    productSelect.innerHTML = '<option value="">-- 3. Chọn sản phẩm --</option>';
    productSelect.disabled = true;

    if (loaiId && adminProductTypes[loaiId]) {
      // Nạp danh mục
      adminProductTypes[loaiId].categories.forEach((catId) => {
        // Chuyển "civic-type-r" thành "Civic Type R"
        const catName = catId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        danhMucSelect.innerHTML += `<option value="${catId}">${catName}</option>`;
      });
      danhMucSelect.disabled = false;
    }
  };

  // 4. Gán sự kiện cho Danh mục
  danhMucSelect.onchange = () => {
    const loaiId = loaiSelect.value;
    const danhMucId = danhMucSelect.value;

    // Reset/disable dropdown sản phẩm
    productSelect.innerHTML = '<option value="">-- 3. Chọn sản phẩm --</option>';
    productSelect.disabled = true;

    if (loaiId && danhMucId) {
      // Nạp sản phẩm
      allProducts = JSON.parse(localStorage.getItem("allProducts")) || {};
      const filtered = Object.values(allProducts).filter(
        p => p.type === loaiId && p.category === danhMucId && p.active
      );

      if (filtered.length > 0) {
        filtered.forEach((p) => {
          productSelect.innerHTML += `<option value="${p.id}">${p.name} (Mã: ${p.id})</option>`;
        });
        productSelect.disabled = false;
      } else {
        productSelect.innerHTML = '<option value="">-- Không có SP --</option>';
      }
    }
  };
}

// Thêm sản phẩm vào phiếu nhập (tạm thời)
function addProductToCurrentPhieu() {
  // 1. Lấy giá trị
  const productId = document.getElementById("phieuNhapProductSelect").value;
  const soLuong = parseInt(document.getElementById("phieuNhapSoLuong").value);
  const giaNhap = parseInt(document.getElementById("phieuNhapGiaNhap").value);

  // 2. Kiểm tra các giá trị
  if (!productId) {
    showGlobalToast("Vui lòng chọn một sản phẩm (ở bước 3)!", true);
    return;
  }
  if (isNaN(soLuong) || soLuong <= 0) {
    showGlobalToast("Vui lòng nhập số lượng hợp lệ!", true);
    return;
  }
  if (isNaN(giaNhap) || giaNhap < 0) {
    showGlobalToast("Vui lòng nhập giá nhập hợp lệ!", true);
    return;
  }

  const product = allProducts[productId];

  // 3. Thêm hoặc cập nhật sản phẩm
  const existingProduct = currentPhieuNhapProducts.find(
    (p) => p.productId === productId
  );
  if (existingProduct) {
    existingProduct.soLuong += soLuong;
    existingProduct.giaNhap = giaNhap;
  } else {
    currentPhieuNhapProducts.push({
      productId: product.id,
      name: product.name,
      soLuong: soLuong,
      giaNhap: giaNhap,
    });
  }

  renderCurrentPhieuProducts(); // Cập nhật bảng

  // 4. Reset form thêm (ĐÃ CẬP NHẬT)
  document.getElementById("phieuNhapLoaiSelect").value = "";
  document.getElementById("phieuNhapDanhMucSelect").innerHTML = '<option value="">-- 2. Chọn loại trước --</option>';
  document.getElementById("phieuNhapDanhMucSelect").disabled = true;
  document.getElementById("phieuNhapProductSelect").innerHTML = '<option value="">-- 3. Chọn danh mục trước --</option>';
  document.getElementById("phieuNhapProductSelect").disabled = true;
  document.getElementById("phieuNhapSoLuong").value = "";
  document.getElementById("phieuNhapGiaNhap").value = "";
}

// Hiển thị danh sách sản phẩm trong modal
function renderCurrentPhieuProducts() {
  const tableBody = document.querySelector("#phieuNhapProductsTable tbody");
  if (!tableBody) return;

  tableBody.innerHTML = "";
  let tongTien = 0;

  currentPhieuNhapProducts.forEach((prod, index) => {
    const thanhTien = prod.soLuong * prod.giaNhap;
    tongTien += thanhTien;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td style="padding: 2vw;">${prod.name}</td>
      <td style="text-align: right; padding: 8px;">${prod.soLuong}</td>
      <td style="text-align: right; padding: 8px;">${prod.giaNhap.toLocaleString(
      "vi-VN"
    )} VNĐ</td>
      <td style="text-align: right; padding: 8px;">${thanhTien.toLocaleString(
      "vi-VN"
    )} VNĐ</td>
      <td style="text-align: center; padding: 8px;">
        <button type="button" class="delete-btn" onclick="removeProductFromCurrentPhieu(${index})">Xóa</button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  // Cập nhật tổng tiền
  document.getElementById("phieuNhapTotal").innerText =
    tongTien.toLocaleString("vi-VN") + " VNĐ";
}

// Xóa sản phẩm khỏi phiếu (tạm thời)
function removeProductFromCurrentPhieu(index) {
  currentPhieuNhapProducts.splice(index, 1);
  renderCurrentPhieuProducts();
}

// Đóng modal phiếu nhập
function closePhieuNhapModal() {
  document.getElementById("phieuNhapModal").style.display = "none";
  currentPhieuNhapProducts = []; // Xóa giỏ hàng tạm
}

// Lưu phiếu nhập (Thêm mới hoặc Sửa)
function savePhieuNhap(event) {
  event.preventDefault();

  const editId = document.getElementById("editPhieuNhapId").value;
  const ngayNhap = document.getElementById("phieuNhapNgay").value;

  if (!ngayNhap) {
    showGlobalToast("Vui lòng chọn ngày nhập!", true);
    return;
  }
  if (currentPhieuNhapProducts.length === 0) {
    showGlobalToast("Phiếu nhập phải có ít nhất 1 sản phẩm!", true);
    return;
  }

  const tongTien = currentPhieuNhapProducts.reduce(
    (total, prod) => total + prod.giaNhap * prod.soLuong,
    0
  );

  if (editId) {
    // Sửa
    const phieuIndex = phieuNhapHang.findIndex((p) => p.id === editId);
    if (phieuIndex > -1) {
      phieuNhapHang[phieuIndex].ngayNhap = ngayNhap;
      phieuNhapHang[phieuIndex].products = currentPhieuNhapProducts;
      phieuNhapHang[phieuIndex].tongTien = tongTien;
    }
  } else {
    // Thêm mới
    const newPhieu = {
      id: "PN-" + Date.now(),
      ngayNhap: ngayNhap,
      status: "pending",
      products: currentPhieuNhapProducts,
      tongTien: tongTien,
    };
    phieuNhapHang.push(newPhieu);
  }

  localStorage.setItem("phieuNhapHang", JSON.stringify(phieuNhapHang));
  closePhieuNhapModal();
  renderPhieuNhapList();
}

// Hoàn thành phiếu nhập
async function completePhieuNhap(id) {
  const phieuIndex = phieuNhapHang.findIndex((p) => p.id === id);
  if (phieuIndex === -1) {
    showGlobalToast("Không tìm thấy phiếu!", true);
    return;
  }

  const userConfirmed = await showConfirmModal(
    "Bạn có chắc muốn hoàn thành phiếu này? <br>Sau khi hoàn thành, phiếu sẽ bị khóa và không thể sửa."
  );
  if (userConfirmed) {
    phieuNhapHang[phieuIndex].status = "completed";

    // Logic cập nhật tồn kho (sẽ làm ở tab "Quản lý tồn kho")
    // updateTonKho(phieuNhapHang[phieuIndex].products);

    localStorage.setItem("phieuNhapHang", JSON.stringify(phieuNhapHang));
    renderPhieuNhapList();
  }
}

// Xóa phiếu nhập
async function deletePhieuNhap(id) {
  const phieu = phieuNhapHang.find((p) => p.id === id);
  if (!phieu) {
    showGlobalToast("Không tìm thấy phiếu!", true);
    return;
  }
  if (phieu.status === "completed") {
    showGlobalToast("Không thể xóa phiếu đã hoàn thành!", true);
    return;
  }

  const userConfirmed = await showConfirmModal(`Bạn có chắc muốn xóa phiếu "${id}"?`);
  if (userConfirmed) {
    phieuNhapHang = phieuNhapHang.filter((p) => p.id !== id);
    localStorage.setItem("phieuNhapHang", JSON.stringify(phieuNhapHang));
    renderPhieuNhapList();
  }
}




// 
// HÀM QUẢN LÝ GIÁ BÁN
//
function loadGiaBanPage(resetPage = false) {
  renderGiaBanSettings(); // Tải cài đặt lợi nhuận
  updateProfitFormUI('init');
  const page = resetPage ? 1 : adminCurrentPages.giaban;
  renderGiaBanTable(page); // Tải bảng giá bán
}

function recalculatePrice(productId, marginToApply) {
  const product = allProducts[productId];
  if (!product) return;

  const costPrice = getCostPrice(productId);
  let newSellingPrice;
  let effectiveMargin = 0; // Tỉ lệ lợi nhuận cuối cùng được áp dụng

  // 1. Tải các mức lợi nhuận
  profitMargins = JSON.parse(localStorage.getItem("profitMargins")) || { byType: {}, byCategory: {}, byProduct: {} };

  // 2. Xác định lợi nhuận để áp dụng (nếu không được cung cấp sẵn)
  if (marginToApply === undefined) {
    const typeMargin = profitMargins.byType[product.type];
    const categoryMargin = profitMargins.byCategory[product.category];
    const productMargin = profitMargins.byProduct[product.id];

    if (productMargin !== undefined) {
      effectiveMargin = productMargin; // Ưu tiên 1: Sản phẩm
    } else if (categoryMargin !== undefined) {
      effectiveMargin = categoryMargin; // Ưu tiên 2: Danh mục
    } else if (typeMargin !== undefined) {
      effectiveMargin = typeMargin; // Ưu tiên 3: Loại
    }
  } else {
    // Nếu hàm được gọi với một tỉ lệ cụ thể (ví dụ: khi nhấn "Áp dụng cho tất cả")
    effectiveMargin = marginToApply;
  }

  // 3. Tính giá bán mới
  if (costPrice > 0) {
    newSellingPrice = Math.round(costPrice * (1 + effectiveMargin / 100));
  } else {
    newSellingPrice = parseInt(product.price?.replace(/[^\d]/g, "") || "0");
  }

  const newPriceFormatted = newSellingPrice.toLocaleString("vi-VN") + " VNĐ";

  // 4. Cập nhật giá bán trong allProducts
  product.price = newPriceFormatted;
  if (product.originalData) {
    product.originalData.price = newPriceFormatted;
  }
}

function renderGiaBanSettings() {
  // 1. Lấy các DOM elements
  const loaiSelect = document.getElementById("profitTypeSelect");
  const danhMucSelect = document.getElementById("profitCategorySelect");
  const productSelect = document.getElementById("profitProductSelect");
  const marginInput = document.getElementById("profitMarginInput");
  const form = document.getElementById("formGhiDeGia"); // Lấy form

  if (!loaiSelect || !danhMucSelect || !productSelect || !marginInput || !form) return;

  // 2. Nạp Loại SP (Chỉ nạp 1 lần)
  if (loaiSelect.options.length <= 1) {
    adminProductTypes = JSON.parse(localStorage.getItem("productTypes")) || {};
    Object.values(adminProductTypes).forEach((type) => {
      if (type.active) {
        loaiSelect.innerHTML += `<option value="${type.id}">${type.name}</option>`;
      }
    });
  }

  // 3. Gán sự kiện (dùng hàm helper updateProfitFormUI)
  loaiSelect.onchange = () => updateProfitFormUI('type');
  danhMucSelect.onchange = () => updateProfitFormUI('category');
  productSelect.onchange = () => updateProfitFormUI('product');

  // 4. Gán sự kiện Submit cho form
  form.onsubmit = saveProfitMargin; // Gán hàm submit mới
}

function updateProfitFormUI(changedElement) {
  const loaiSelect = document.getElementById("profitTypeSelect");
  const danhMucSelect = document.getElementById("profitCategorySelect");
  const productSelect = document.getElementById("profitProductSelect");
  const marginInput = document.getElementById("profitMarginInput");
  profitMargins = JSON.parse(localStorage.getItem("profitMargins")) || { byType: {}, byCategory: {}, byProduct: {} };

  const loaiId = loaiSelect.value;
  const danhMucId = danhMucSelect.value;
  const productId = productSelect.value;

  // Logic nạp Danh mục (khi Loại thay đổi)
  if (changedElement === 'init' || changedElement === 'type') {
    // Giữ giá trị cũ (nếu có) để khôi phục sau khi nạp
    const oldDanhMucId = danhMucSelect.value;

    danhMucSelect.innerHTML = '<option value="">-- (Tất cả) --</option>';
    danhMucSelect.disabled = true;

    if (loaiId && adminProductTypes[loaiId]) {
      adminProductTypes[loaiId].categories.forEach(catId => {
        const catName = catId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        danhMucSelect.innerHTML += `<option value="${catId}">${catName}</option>`;
      });
      danhMucSelect.disabled = false;
      danhMucSelect.value = oldDanhMucId; // Cố gắng khôi phục giá trị cũ
    }
  }

  // Logic nạp Sản phẩm (khi Loại hoặc Danh mục thay đổi)
  if (changedElement === 'init' || changedElement === 'type' || changedElement === 'category') {
    // Giữ giá trị cũ (nếu có)
    const oldProductId = productSelect.value;

    productSelect.innerHTML = '<option value="">-- (Tất cả) --</option>';
    productSelect.disabled = true;

    if (loaiId) {
      allProducts = JSON.parse(localStorage.getItem("allProducts")) || {};
      let filtered = Object.values(allProducts).filter(p => p.type === loaiId && p.active);

      // Lấy giá trị danh mục *hiện tại* sau khi có thể đã được nạp lại
      const currentDanhMucId = danhMucSelect.value;
      if (currentDanhMucId) {
        filtered = filtered.filter(p => p.category === currentDanhMucId);
      }

      if (filtered.length > 0) {
        filtered.forEach((p) => {
          productSelect.innerHTML += `<option value="${p.id}">${p.name} (Mã: ${p.id})</option>`;
        });
        productSelect.disabled = false;
        productSelect.value = oldProductId; // Cố gắng khôi phục giá trị cũ
      } else {
        productSelect.innerHTML = '<option value="">-- Không có SP --</option>';
      }
    }
  }

  // === CẬP NHẬT LOGIC HIỂN THỊ INPUT % ===
  // (Lấy giá trị ID mới nhất sau khi các dropdown đã được cập nhật)
  const finalProductId = productSelect.value;
  const finalDanhMucId = danhMucSelect.value;
  const finalLoaiId = loaiSelect.value;

  if (finalProductId) {
    // 1. Đã chọn SP -> Hiển thị % ghi đè SP (nếu có)
    const productMargin = profitMargins.byProduct[finalProductId];
    marginInput.value = (productMargin !== undefined) ? productMargin.toFixed(1) : "";
    marginInput.placeholder = `Ghi đè cho ${finalProductId}`;

  } else if (finalDanhMucId) {
    // 2. Đã chọn Danh mục -> Hiển thị % ghi đè DM (nếu có)
    const categoryMargin = profitMargins.byCategory[finalDanhMucId];
    marginInput.value = (categoryMargin !== undefined) ? categoryMargin.toFixed(1) : "";
    marginInput.placeholder = `Mặc định cho DM ${finalDanhMucId}`;

  } else if (finalLoaiId) {
    // 3. Chỉ chọn Loại -> Hiển thị % của Loại
    const typeMargin = profitMargins.byType[finalLoaiId];
    marginInput.value = (typeMargin !== undefined) ? typeMargin.toFixed(1) : "";
    marginInput.placeholder = `Mặc định cho Loại ${finalLoaiId}`;

  } else {
    // 4. Chưa chọn gì
    marginInput.value = "";
    marginInput.placeholder = "Chọn Loại hoặc SP";
  }
}

// LƯU TỈ LỆ LỢI NHUẬN CỦA LOẠI ĐANG CHỌN 
function saveProfitMargin(event) {
  event.preventDefault();

  const loaiId = document.getElementById("profitTypeSelect").value;
  const danhMucId = document.getElementById("profitCategorySelect").value;
  const productId = document.getElementById("profitProductSelect").value;
  const marginInput = document.getElementById("profitMarginInput").value.trim();

  if (!loaiId) {
    showGlobalToast("Vui lòng chọn ít nhất một Loại sản phẩm.", true);
    return;
  }

  profitMargins = JSON.parse(localStorage.getItem("profitMargins")) || { byType: {}, byCategory: {}, byProduct: {} };

  if (marginInput !== "" && (isNaN(parseFloat(marginInput)) || parseFloat(marginInput) < 0)) {
    showGlobalToast("Vui lòng nhập một tỉ lệ lợi nhuận hợp lệ (số > 0) hoặc để trống để xóa.", true);
    return;
  }

  const newMargin = (marginInput === "") ? undefined : parseFloat(marginInput); // undefined nếu xóa

  if (productId) {
    // === LOGIC 1: LƯU CHO SẢN PHẨM ===
    const product = allProducts[productId];
    if (newMargin === undefined) {
      delete profitMargins.byProduct[productId];
      showGlobalToast(`Đã xóa ghi đè cho ${product.name}.`, false);
    } else {
      profitMargins.byProduct[productId] = newMargin;
      showGlobalToast(`Đã áp dụng lợi nhuận ghi đè ${newMargin}% cho ${product.name}.`, false);
    }
    recalculatePrice(productId, newMargin);

  } else if (danhMucId) {
    // === LOGIC 2: LƯU VÀ ÁP DỤNG CHO DANH MỤC ===
    if (newMargin === undefined) {
      delete profitMargins.byCategory[danhMucId];
      showGlobalToast(`Đã XÓA lợi nhuận mặc định cho Danh mục ${danhMucId}.`, false);
    } else {
      profitMargins.byCategory[danhMucId] = newMargin;
      showGlobalToast(`Đã LƯU lợi nhuận mặc định ${newMargin}% cho Danh mục ${danhMucId}.`, false);
    }

    Object.values(allProducts).forEach(p => {
      if (p.type === loaiId && p.category === danhMucId) {
        recalculatePrice(p.id, newMargin);
      }
    });

  } else if (loaiId) {
    // === LOGIC 3: LƯU VÀ ÁP DỤNG CHO LOẠI ===
    if (newMargin === undefined) {
      delete profitMargins.byType[loaiId];
      showGlobalToast(`Đã XÓA lợi nhuận mặc định cho Loại ${loaiId}.`, false);
    } else {
      profitMargins.byType[loaiId] = newMargin;
      showGlobalToast(`Đã LƯU lợi nhuận mặc định ${newMargin}% cho Loại ${loaiId}.`, false);
    }

    Object.values(allProducts).forEach(p => {
      if (p.type === loaiId) {
        recalculatePrice(p.id, newMargin);
      }
    });
  }

  // 5. Lưu tất cả (Bây giờ mới lưu)
  localStorage.setItem("profitMargins", JSON.stringify(profitMargins));
  localStorage.setItem("allProducts", JSON.stringify(allProducts));
  updateAppDataFromAllProducts();

  // 6. Tải lại bảng & Form
  renderGiaBanTable(1);
  updateProfitFormUI('save');
}

// HÀM MỚI: Cập nhật giá bán thủ công (chỉ chạy khi nhấn nút - KHÔNG ĐỔI)
function updateSellingPrice(productId, newPriceString) {
  profitMargins = JSON.parse(localStorage.getItem("profitMargins")) || {
    byType: {},
    byProduct: {},
  };

  const newPriceValue = parseInt(newPriceString.replace(/[^\d]/g, "")) || 0;
  const costPrice = getCostPrice(productId);

  // 1. Cập nhật % lợi nhuận thủ công (byProduct)
  // Việc lưu lợi nhuận vào byProduct[productId] chính là cách ưu tiên giá này
  if (costPrice > 0) {
    const newMargin = (newPriceValue / costPrice - 1) * 100;
    profitMargins.byProduct[productId] = newMargin; // <-- LƯU CÀI ĐẶT THỦ CÔNG
  } else {
    // Nếu không có giá vốn, xóa cài đặt thủ công % lợi nhuận
    delete profitMargins.byProduct[productId];
  }
  localStorage.setItem("profitMargins", JSON.stringify(profitMargins));

  // 2. Cập nhật giá bán thực tế trong allProducts
  if (allProducts[productId]) {
    const newPriceFormatted = newPriceValue.toLocaleString("vi-VN") + " VNĐ";
    allProducts[productId].price = newPriceFormatted;

    if (allProducts[productId].originalData) {
      allProducts[productId].originalData.price = newPriceFormatted;
    }
  }

  // 3. Đồng bộ hóa dữ liệu
  localStorage.setItem("allProducts", JSON.stringify(allProducts));
  updateAppDataFromAllProducts();

  showGlobalToast(
    `Đã cập nhật giá bán thủ công cho ${allProducts[productId]?.name || productId
    } thành ${newPriceValue.toLocaleString(
      "vi-VN"
    )} VNĐ. Cài đặt này sẽ được ưu tiên.`, false
  );
}

// HÀM HELPER: Lấy giá vốn (giá nhập cuối cùng) của 1 sản phẩm
function getCostPrice(productId) {
  // Đảm bảo tải dữ liệu mới nhất
  const phieuNhapHang = JSON.parse(localStorage.getItem("phieuNhapHang")) || [];
  let latestCost = 0;

  for (const phieu of [...phieuNhapHang].reverse()) {
    if (phieu.status === "completed") {
      const product = phieu.products.find((p) => p.productId === productId);
      if (product) {
        latestCost = product.giaNhap;
        break;
      }
    }
  }
  return latestCost;
}
// HÀM HIỂN THỊ BẢNG GIÁ BÁN
function renderGiaBanTable(page = 1) {
  // Tải dữ liệu từ localStorage để đảm bảo tính nhất quán và chống lỗi
  const currentAllProducts =
    JSON.parse(localStorage.getItem("allProducts")) || {};
  let productList = Object.values(currentAllProducts);

  // Giả định các biến global tồn tại
  adminCurrentPages.giaban = page;

  const tableBody = document.querySelector("#bangGiaBan tbody");
  if (!tableBody) return;

  const searchKeyword = document
    .getElementById("searchGiaBan")
    ?.value.toLowerCase();

  // Kiểm tra nếu không có sản phẩm nào
  if (productList.length === 0) {
    const colSpan = 5;
    tableBody.innerHTML = `<tr><td colspan="${colSpan}" style="text-align: center; padding: 20px;">Không tồn tại sản phẩm nào được tìm thấy.</td></tr>`;

    if (typeof renderPaginationHelper === "function") {
      renderPaginationHelper("giaban-pagination", 0, 1, () => { });
    }
    return;
  }

  // Lọc sản phẩm
  if (searchKeyword) {
    productList = productList.filter(
      (p) =>
        p.name.toLowerCase().includes(searchKeyword) ||
        p.id.toLowerCase().includes(searchKeyword)
    );
  }

  // Trường hợp sau khi lọc không tìm thấy
  if (productList.length === 0 && searchKeyword) {
    const colSpan = 5;
    tableBody.innerHTML = `<tr><td colspan="${colSpan}" style="text-align: center; padding: 20px;">Không tồn tại sản phẩm mà bạn muốn kiếm.</td></tr>`;
    if (typeof renderPaginationHelper === "function") {
      renderPaginationHelper("giaban-pagination", 0, 1, () => { });
    }
    return;
  }

  // Phân trang
  const totalPages = Math.ceil(productList.length / ADMIN_PER_PAGE);
  const paginatedProducts = productList.slice(
    (page - 1) * ADMIN_PER_PAGE,
    page * ADMIN_PER_PAGE
  );

  tableBody.innerHTML = ""; // Xóa nội dung cũ

  paginatedProducts.forEach((p) => {
    const costPrice = getCostPrice(p.id);
    // Sử dụng optional chaining p.price? để tránh lỗi nếu price là null
    const sellingPrice = parseInt(p.price?.replace(/[^\d]/g, "") || "0") || 0;

    const marginPercent =
      costPrice > 0 ? (sellingPrice / costPrice - 1) * 100 : 0;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${costPrice.toLocaleString("vi-VN")} VNĐ</td>
      <td style="font-weight: bold; color: ${marginPercent >= 0 ? "green" : "red"
      };">
        ${marginPercent.toFixed(1)} %
      </td>
      <td style="display: flex; align-items: center; gap: 10px;">
        <input 
          type="number" 
          class="gia-ban-input" 
          data-id="${p.id}"
          value="${sellingPrice}" 
          min="0"
          style="width: 15vw;"
        > 
        <span>VNĐ</span>
        <button class="formbutton update-price-btn" data-id="${p.id
      }" style="padding: 1.2vh 1.5vw; height: auto; margin: 0; background-color: #f39c12;">
          ✓ Xác nhận
        </button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  // Vẽ phân trang
  if (typeof renderPaginationHelper === "function") {
    renderPaginationHelper("giaban-pagination", totalPages, page, (p) =>
      renderGiaBanTable(p)
    );
  }
}

// HÀM MỚI: Cập nhật giá bán thủ công (chỉ chạy khi nhấn nút)
function updateSellingPrice(productId, newPriceString) {
  profitMargins = JSON.parse(localStorage.getItem("profitMargins")) || {
    byType: {},
    byProduct: {},
  };

  const newPriceValue = parseInt(newPriceString.replace(/[^\d]/g, "")) || 0;
  const costPrice = getCostPrice(productId);

  // 1. Cập nhật % lợi nhuận thủ công (byProduct)
  if (costPrice > 0) {
    const newMargin = (newPriceValue / costPrice - 1) * 100;
    profitMargins.byProduct[productId] = newMargin;
  } else {
    // Nếu không có giá vốn, xóa cài đặt thủ công % lợi nhuận
    delete profitMargins.byProduct[productId];
  }
  localStorage.setItem("profitMargins", JSON.stringify(profitMargins));

  // 2. Cập nhật giá bán thực tế trong allProducts
  if (allProducts[productId]) {
    const newPriceFormatted = newPriceValue.toLocaleString("vi-VN") + " VNĐ";
    allProducts[productId].price = newPriceFormatted;

    if (allProducts[productId].originalData) {
      allProducts[productId].originalData.price = newPriceFormatted;
    }
  }

  // 3. Đồng bộ hóa dữ liệu
  localStorage.setItem("allProducts", JSON.stringify(allProducts));
  updateAppDataFromAllProducts();


  showGlobalToast(
    `Đã cập nhật giá bán cho ${allProducts[productId]?.name || productId
    } thành ${newPriceValue.toLocaleString("vi-VN")} VNĐ.`, false
  );
}




// 
// HÀM QUẢN LÝ GIÁ BÁN
//
//Hàm Helper: Chuyển đổi chuỗi ngày VN (dd/mm/yyyy, ...) sang đối tượng Date
function parseVNDate(dateString) {
  if (!dateString) return null;
  try {
    // Tách chuỗi bằng dấu phẩy hoặc dấu cách
    let parts = dateString.split(/[, ]+/); // Tách ra thành ["22:45:18", "3/11/2025"] hoặc ["03/11/2025", "21:37:25"]

    let datePart = null;

    // Tìm phần tử có chứa dấu "/"
    for (const part of parts) {
      if (part.includes("/")) {
        datePart = part; // "3/11/2025" hoặc "03/11/2025"
        break;
      }
    }

    if (!datePart) return null; // Không tìm thấy phần ngày

    const dateParts = datePart.split("/"); // ["3", "11", "2025"]
    if (dateParts.length === 3) {
      // new Date(year, monthIndex, day)
      return new Date(dateParts[2], dateParts[1] - 1, dateParts[0]);
    }
    return null;
  } catch (error) {
    console.error("Error parsing date:", dateString, error);
    return null;
  }
}

// Hàm Helper: Lấy tất cả đơn hàng từ localStorage
function flattenAllOrders() {
  const allOrdersByEmail = JSON.parse(localStorage.getItem("orders")) || {};
  let flatList = [];

  Object.keys(allOrdersByEmail).forEach((email) => {
    const userOrders = allOrdersByEmail[email] || [];
    userOrders.forEach((order) => {
      flatList.push({
        ...order,
        userEmail: email, // Thêm email của người dùng vào đơn hàng
      });
    });
  });

  // Sắp xếp đơn hàng mới nhất lên đầu
  flatList.sort((a, b) => {
    const dateA = parseVNDate(a.date) || 0;
    const dateB = parseVNDate(b.date) || 0;
    return dateB - dateA;
  });

  return flatList;
}

// Hàm chính: Tải trang quản lý đơn hàng
function loadDonHangPage() {
  allOrdersData = flattenAllOrders(); // Nạp dữ liệu vào biến toàn cục
  renderDonHangList(1); // Hiển thị danh sách
}

// Hiển thị danh sách đơn hàng ra bảng (dựa trên bộ lọc)
function renderDonHangList(page = 1) {
  adminCurrentPages.donhang = page;
  const tableBody = document.querySelector("#donHangTable tbody");
  if (!tableBody) return;

  // Lấy giá trị từ các bộ lọc
  const startDate = document.getElementById("filterNgayBatDau").value;
  const endDate = document.getElementById("filterNgayKetThuc").value;
  const statusFilter = document.getElementById("filterTrangThai").value;

  let filteredOrders = [...allOrdersData]; // Bắt đầu với tất cả đơn hàng

  // 1. Lọc theo trạng thái
  if (statusFilter) {
    filteredOrders = filteredOrders.filter(
      (order) => order.status === statusFilter
    );
  }

  // 2. Lọc theo ngày bắt đầu
  if (startDate) {
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0); // Đặt về đầu ngày
    filteredOrders = filteredOrders.filter((order) => {
      const orderDate = parseVNDate(order.date);
      return orderDate && orderDate >= start;
    });
  }

  // 3. Lọc theo ngày kết thúc
  if (endDate) {
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999); // Đặt về cuối ngày
    filteredOrders = filteredOrders.filter((order) => {
      const orderDate = parseVNDate(order.date);
      return orderDate && orderDate <= end;
    });
  }

  if (filteredOrders.length === 0) {
    const colSpan = 7;
    tableBody.innerHTML = `<tr><td colspan="${colSpan}" style="text-align: center; padding: 20px;">Không tồn tại đơn hàng mà bạn muốn kiếm.</td></tr>`;
    renderPaginationHelper("donhang-pagination", 0, 1, () => { }); // Xóa phân trang
    return;
  }

  // Phân trang (TRÊN DỮ LIỆU ĐÃ LỌC)
  const totalPages = Math.ceil(filteredOrders.length / ADMIN_PER_PAGE);
  const paginatedOrders = filteredOrders.slice(
    (page - 1) * ADMIN_PER_PAGE,
    page * ADMIN_PER_PAGE
  );

  tableBody.innerHTML = "";

  paginatedOrders.forEach((order) => {
    let statusColor;
    switch (order.status) {
      case "Đang xử lý":
        statusColor = "orange";
        break;
      case "Đang giao hàng":
        statusColor = "#3498db";
        break;
      case "Đã giao thành công":
        statusColor = "green";
        break;
      case "Đã hủy":
        statusColor = "red";
        break;
      default:
        statusColor = "black";
    }

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${order.id}</td>
      <td>${order.userEmail}</td>
      <td>${order.date}</td>
      <td>${order.ngayGiaoDuKien || 'N/A'}</td> <td>${order.total.toLocaleString("vi-VN")} VNĐ</td>
      <td style="color: ${statusColor}; font-weight: 600;">${order.status}</td>
      <td>
        <button class="edit-btn" data-id="${order.id}" data-email="${order.userEmail
      }">Xem/Sửa</button>
      </td>
    `;
    tableBody.appendChild(row);
  });

  // Vẽ phân trang
  renderPaginationHelper("donhang-pagination", totalPages, page, (p) =>
    renderDonHangList(p)
  );
}

// Mở Modal để xem chi tiết và sửa trạng thái
function openDonHangModal(orderId, userEmail) {
  const allOrdersByEmail = JSON.parse(localStorage.getItem("orders")) || {};
  const userOrders = allOrdersByEmail[userEmail] || [];
  const order = userOrders.find((o) => o.id === orderId);

  if (!order) {
    showGlobalToast("Không tìm thấy đơn hàng!", true);
    return;
  }

  // Điền thông tin vào Modal
  document.getElementById(
    "donHangModalTitle"
  ).innerText = `Chi tiết Đơn hàng: ${order.id}`;
  document.getElementById("editDonHangId").value = order.id;
  document.getElementById("editDonHangUserEmail").value = userEmail;

  document.getElementById("dh-id").innerText = order.id;
  document.getElementById("dh-email").innerText = userEmail;
  document.getElementById("dh-ten").innerText = order.customerInfo.hoTen;
  document.getElementById("dh-sdt").innerText = order.customerInfo.soDienThoai;
  document.getElementById("dh-diachi").innerText = order.customerInfo.diaChi;
  document.getElementById("dh-ngaydat").innerText = order.date;
  document.getElementById("dh-ngaygiao").innerText = order.ngayGiaoDuKien || 'N/A';
  document.getElementById(
    "dh-tongtien"
  ).innerText = `${order.total.toLocaleString("vi-VN")} VNĐ`;
  document.getElementById("dh-pptt").innerText =
    order.method === "COD" ? "Thanh toán khi nhận hàng" : "Chuyển khoản";

  // Cột 2: Sản phẩm (Thêm kiểm tra tồn kho)
  const productsTableBody = document.querySelector(
    "#donHangProductsTable tbody"
  );
  productsTableBody.innerHTML = "";

  let canFulfill = true; // Cờ kiểm tra
  const today = new Date(); // Tính tồn kho tới hôm nay

  order.products.forEach((p) => {
    // p.code là productId (vd: "car1")
    const currentStock = calculateInventory(p.code, today);
    const shortFall = p.quantity - currentStock;
    let stockWarning = "";

    if (shortFall > 0) {
      stockWarning = `<br><small style="color: red; font-weight: 600;">(Không đủ - Thiếu ${shortFall})</small>`;
      canFulfill = false; // Nếu thiếu 1 sản phẩm, không thể duyệt đơn
    } else {
      stockWarning = `<br><small style="color: green;">(Tồn kho: ${currentStock})</small>`;
    }

    productsTableBody.innerHTML += `
      <tr>
        <td style="padding: 1.5vw;">${p.name} ${stockWarning}</td>
        <td style="text-align: right; padding: 5px;">${p.quantity}</td>
        <td style="text-align: right; padding: 5px;">${p.price.toLocaleString(
      "vi-VN"
    )}</td>
      </tr>
    `;
  });


  const lyDoContainer = document.getElementById("dh-lydohuy-container");
  const lyDoSpan = document.getElementById("dh-lydohuy");
  if (order.status === "Đã hủy" && order.cancellationReason) {
    lyDoSpan.innerText = order.cancellationReason;
    lyDoContainer.style.display = "block";
  } else {
    lyDoSpan.innerText = "";
    lyDoContainer.style.display = "none";
  }

  const statusSelect = document.getElementById("donHangStatusSelect");
  const saveButton = document.getElementById("dh-save-btn");
  statusSelect.value = order.status;

  // Lấy tất cả các option
  const optionXuLy = statusSelect.querySelector('option[value="Đang xử lý"]');
  const optionGiaoHang = statusSelect.querySelector('option[value="Đang giao hàng"]');
  const optionThanhCong = statusSelect.querySelector('option[value="Đã giao thành công"]');
  const optionHuy = statusSelect.querySelector('option[value="Đã hủy"]');

  // Reset (mở khóa tất cả)
  optionXuLy.disabled = false;
  optionGiaoHang.disabled = false;
  optionThanhCong.disabled = false;
  optionHuy.disabled = false;
  statusSelect.disabled = false;
  saveButton.disabled = false;
  saveButton.style.backgroundColor = "";
  saveButton.style.cursor = "pointer";

  const currentStatus = order.status;

  if (currentStatus === "Đang giao hàng") {
    optionXuLy.disabled = true;
  }
  else if (currentStatus === "Đã giao thành công") {
    optionXuLy.disabled = true;
    optionGiaoHang.disabled = true;
    optionHuy.disabled = true; // Không thể hủy đơn đã giao
    statusSelect.disabled = true;
    saveButton.disabled = true;
    saveButton.style.backgroundColor = "#999"; // Màu xám
    saveButton.style.cursor = "not-allowed";
  }
  else if (currentStatus === "Đã hủy") {
    // Đã hủy -> Khóa (không thể làm gì nữa)
    optionXuLy.disabled = true;
    optionGiaoHang.disabled = true;
    optionThanhCong.disabled = true;
    optionHuy.disabled = true; // Khóa chính nó
    statusSelect.disabled = true;
    saveButton.disabled = true;
    saveButton.style.backgroundColor = "#999"; // Màu xám
    saveButton.style.cursor = "not-allowed";
  }
  document.getElementById("donHangModal").style.display = "flex";
}

// Đóng Modal chi tiết đơn hàng
function closeDonHangModal() {
  document.getElementById("donHangModal").style.display = "none";
}

// Lưu trạng thái đơn hàng (khi nhấn nút trong Modal)
async function saveDonHangStatus(event) {
  event.preventDefault();

  const orderId = document.getElementById("editDonHangId").value;
  const userEmail = document.getElementById("editDonHangUserEmail").value;
  const newStatus = document.getElementById("donHangStatusSelect").value;

  if (!orderId || !userEmail) {
    showGlobalToast("Lỗi: Không xác định được đơn hàng.", true);
    return;
  }

  const allOrdersByEmail = JSON.parse(localStorage.getItem("orders")) || {};
  const userOrders = allOrdersByEmail[userEmail] || [];
  const orderIndex = userOrders.findIndex((o) => o.id === orderId);

  if (orderIndex === -1) {
    showGlobalToast("Lỗi: Không tìm thấy đơn hàng trong cơ sở dữ liệu.", true);
    return;
  }

  const oldStatus = userOrders[orderIndex].status;
  if (oldStatus === newStatus) {
    showGlobalToast("Bạn chưa thay đổi trạng thái!", true);
    return;
  }

  let cancellationReason = null;
  if (newStatus === "Đã hủy" && oldStatus !== "Đã hủy") {
    cancellationReason = await openReasonModal("Bạn đang hủy đơn hàng. Vui lòng nhập lý do:");

    // Nếu Admin nhấn "Hủy bỏ" trên modal lý do
    if (cancellationReason === null) {
      return; // Dừng thao tác
    }
  }

  const userConfirmed = await showConfirmModal(
    `<br>Bạn có chắc muốn đổi trạng thái từ [${oldStatus}] sang [${newStatus}]?`
  );
  if (!userConfirmed) {
    return; // Dừng nếu hủy
  }

  // Lưu trạng thái mới
  userOrders[orderIndex].status = newStatus;

  // Lưu lý do (nếu có)
  if (cancellationReason) {
    userOrders[orderIndex].cancellationReason = cancellationReason;
  }

  allOrdersByEmail[userEmail] = userOrders;

  localStorage.setItem("orders", JSON.stringify(allOrdersByEmail));

  showGlobalToast("Cập nhật trạng thái đơn hàng thành công!", false);
  closeDonHangModal();

  allOrdersData = flattenAllOrders();
  renderDonHangList(adminCurrentPages.donhang);
}




// 
// HÀM QUẢN LÝ TỒN KHO
//
// Hàm chính: Tải trang quản lý tồn kho
function loadTonKhoPage() {
  // Đặt giá trị mặc định cho các input ngày (Giữ nguyên code cũ)
  const today = new Date().toISOString().split("T")[0];
  if (!document.getElementById("tonKhoNgay").value) {
    document.getElementById("tonKhoNgay").value = today;
  }
  if (!document.getElementById("nxtEndDate").value) {
    document.getElementById("nxtEndDate").value = today;
  }
  if (!document.getElementById("nxtStartDate").value) {
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    document.getElementById("nxtStartDate").value = oneMonthAgo
      .toISOString()
      .split("T")[0];
  }

  // Nạp các dropdown (Giữ nguyên code cũ)
  initTonKhoDropdowns();

  //Đặt tab mặc định là tab đầu tiên ===
  const firstTabButton = document.querySelector('#page-tonkho .admin-tab-button');
  if (firstTabButton) {
    // Lấy ID tab từ onclick (vd: "tab-baocao-tonkho")
    try {
      const tabId = firstTabButton.getAttribute('onclick').match(/'([^']+)'/)[1];
      switchTonKhoTab(tabId, firstTabButton);
    } catch (e) {
      console.error("Lỗi khi đặt tab tồn kho mặc định:", e);
    }
  }
}

// Nạp các dropdown (select) cho trang tồn kho
function initTonKhoDropdowns() {
  const loaiSelect = document.getElementById("tonKhoLoaiSP");
  const nxtLoaiSelect = document.getElementById("nxtFilterLoai"); // <-- THÊM DÒNG NÀY
  const productSelect = document.getElementById("nxtProductSelect"); // Dropdown này đã bị xóa khỏi HTML

  if (loaiSelect.options.length <= 1) {
    adminProductTypes = JSON.parse(localStorage.getItem("productTypes")) || {};

    // === SỬA Ở ĐÂY ===
    let typeOptionsHTML = '<option value="">-- Tất cả loại --</option>'; // Tạo HTML
    Object.values(adminProductTypes).forEach((type) => {
      typeOptionsHTML += `<option value="${type.id}">${type.name}</option>`;
    });

    loaiSelect.innerHTML = typeOptionsHTML; // Gán cho bộ lọc 1
    if (nxtLoaiSelect) {
      nxtLoaiSelect.innerHTML = typeOptionsHTML; // Gán cho bộ lọc 2 (NXT)
    }
    // === KẾT THÚC SỬA ===
  }

  // Logic nạp cho "nxtProductSelect" (dropdown cũ) không còn cần thiết
  // nhưng có thể giữ lại để tránh lỗi nếu DOM vẫn còn
  if (productSelect && productSelect.options.length <= 1) {
    allProducts = JSON.parse(localStorage.getItem("allProducts")) || {};
    const sortedProducts = Object.values(allProducts).sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    let optionsHTML = `
      <option value="">-- Chọn một sản phẩm --</option>
      <option value="ALL">-- Tất cả sản phẩm --</option>
    `;

    sortedProducts.forEach((p) => {
      optionsHTML += `<option value="${p.id}">${p.name} (Mã: ${p.id})</option>`;
    });

    productSelect.innerHTML = optionsHTML;
  }
}

// Hàm CỐT LÕI: Tính toán tồn kho của 1 sản phẩm TÍNH ĐẾN (<=) một ngày cụ thể
function calculateInventory(productId, endDate) {
  let totalNhap = 0;
  let totalXuat = 0;

  // Đảm bảo endDate là cuối ngày (23:59:59)
  endDate.setHours(23, 59, 59, 999);

  // 1. TÍNH TỔNG NHẬP (Từ phiếu nhập ĐÃ HOÀN THÀNH)
  phieuNhapHang = JSON.parse(localStorage.getItem("phieuNhapHang")) || [];
  phieuNhapHang.forEach((phieu) => {
    if (phieu.status === "completed") {
      const ngayNhap = new Date(phieu.ngayNhap);
      if (ngayNhap <= endDate) {
        phieu.products.forEach((p) => {
          if (p.productId === productId) {
            totalNhap += p.soLuong;
          }
        });
      }
    }
  });

  // 2. TÍNH TỔNG XUẤT (Từ đơn hàng KHÔNG BỊ HỦY)
  // Phải dùng lại hàm flattenAllOrders và parseVNDate từ trang Đơn hàng
  const allOrdersFlat = flattenAllOrders();
  allOrdersFlat.forEach((order) => {
    // "Đang giao hàng" cũng là một trạng thái hợp lệ đã xuất
    if (
      order.status === "Đang giao hàng" ||
      order.status === "Đã giao thành công"
    ) {
      const orderDate = parseVNDate(order.date);
      if (orderDate && orderDate <= endDate) {
        order.products.forEach((p) => {
          if (p.code === productId) {
            totalXuat += p.quantity;
          }
        });
      }
    }
  });

  // 3. Trả về tồn kho
  return totalNhap - totalXuat;
}

// Chạy Báo cáo Tồn kho (Tính năng 1)
function runTonKhoReport() {
  const endDateStr = document.getElementById("tonKhoNgay").value;
  if (!endDateStr) {
    showGlobalToast("Vui lòng chọn ngày để tra cứu!", true);
    return;
  }
  const endDate = new Date(endDateStr);
  const filterLoai = document.getElementById("tonKhoLoaiSP").value;
  const searchKeyword = document
    .getElementById("searchTonKho")
    .value.toLowerCase();
  const tableBody = document.querySelector("#tonKhoTable tbody");

  allProducts = JSON.parse(localStorage.getItem("allProducts")) || {};
  let productList = Object.values(allProducts);

  // Lọc
  if (filterLoai) {
    productList = productList.filter((p) => p.type === filterLoai);
  }
  if (searchKeyword) {
    productList = productList.filter(
      (p) =>
        p.name.toLowerCase().includes(searchKeyword) ||
        p.id.toLowerCase().includes(searchKeyword)
    );
  }

  tableBody.innerHTML = "";
  if (productList.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="4">Không tồn tại sản phẩm mà bạn muốn kiếm.</td></tr>`;
    return;
  }

  productList.forEach((p) => {
    const tonKho = calculateInventory(p.id, new Date(endDate)); // Phải tạo Date mới
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${p.type}</td>
      <td style="font-weight: bold; ${tonKho <= 0 ? "color: red;" : ""
      }">${tonKho}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Chạy Cảnh báo Tồn kho thấp (Tính năng 2)
function runLowStockReport() {
  const threshold =
    parseInt(document.getElementById("lowStockThreshold").value) || 0;
  const tableBody = document.querySelector("#lowStockTable tbody");
  const today = new Date();

  allProducts = JSON.parse(localStorage.getItem("allProducts")) || {};
  let productList = Object.values(allProducts);
  let lowStockList = [];

  productList.forEach((p) => {
    const tonKho = calculateInventory(p.id, new Date(today));
    if (tonKho <= threshold) {
      lowStockList.push({ ...p, tonKho: tonKho });
    }
  });

  tableBody.innerHTML = "";
  if (lowStockList.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="3">Không có sản phẩm nào dưới ngưỡng ${threshold}.</td></tr>`;
    return;
  }

  lowStockList.sort((a, b) => a.tonKho - b.tonKho); // Sắp xếp

  lowStockList.forEach((p) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td style="font-weight: bold; color: red;">${p.tonKho}</td>
    `;
    tableBody.appendChild(row);
  });
}

// Chạy Báo cáo Nhập-Xuất-Tồn (Tính năng 3)
function runNXTReport() {
  // 1. Lấy tất cả giá trị đầu vào (Giữ nguyên)
  const startDateStr = document.getElementById("nxtStartDate").value;
  const endDateStr = document.getElementById("nxtEndDate").value;
  const filterLoai = document.getElementById("nxtFilterLoai").value;
  const searchKeyword = document.getElementById("nxtFilterTen").value.toLowerCase();
  const resultDiv = document.getElementById("nxtReportResultContainer");

  if (!startDateStr || !endDateStr) {
    resultDiv.innerHTML = `<p style="color: red; text-align: center;">Vui lòng chọn đủ ngày bắt đầu và kết thúc.</p>`;
    return;
  }

  const startDate = new Date(startDateStr);
  startDate.setHours(0, 0, 0, 0);
  const endDate = new Date(endDateStr);
  endDate.setHours(23, 59, 59, 999);

  const prevDate = new Date(startDate.getTime());
  prevDate.setDate(prevDate.getDate() - 1);
  prevDate.setHours(23, 59, 59, 999);

  // 2. Lọc danh sách sản phẩm (Giữ nguyên)
  allProducts = JSON.parse(localStorage.getItem('allProducts')) || {};
  let productList = Object.values(allProducts);

  if (filterLoai) {
    productList = productList.filter(p => p.type === filterLoai);
  }
  if (searchKeyword) {
    productList = productList.filter(p => p.name.toLowerCase().includes(searchKeyword) || p.id.toLowerCase().includes(searchKeyword));
  }

  if (productList.length === 0) {
    resultDiv.innerHTML = `<p style="text-align: center;">Không tìm thấy sản phẩm nào phù hợp.</p>`;
    return;
  }

  // 3. Tối ưu hóa (Giữ nguyên)
  const nhapTrongKyMap = {};
  const xuatTrongKyMap = {};

  const phieuNhapHang = JSON.parse(localStorage.getItem("phieuNhapHang")) || [];
  phieuNhapHang.forEach(phieu => {
    if (phieu.status === 'completed') {
      const ngayNhap = new Date(phieu.ngayNhap);
      if (ngayNhap >= startDate && ngayNhap <= endDate) {
        phieu.products.forEach(p => {
          nhapTrongKyMap[p.productId] = (nhapTrongKyMap[p.productId] || 0) + p.soLuong;
        });
      }
    }
  });

  const allOrdersFlat = flattenAllOrders();
  allOrdersFlat.forEach(order => {
    if (order.status === 'Đang giao hàng' || order.status === 'Đã giao thành công') {
      const orderDate = parseVNDate(order.date);
      if (orderDate && orderDate >= startDate && orderDate <= endDate) {
        order.products.forEach(p => {
          xuatTrongKyMap[p.code] = (xuatTrongKyMap[p.code] || 0) + p.quantity;
        });
      }
    }
  });

  // === PHẦN TỐI ƯU HÓA TỒN ĐẦU KỲ (THÊM MỚI) ===
  const tonDauKyMap = {};
  const nhapDauKyMap = {};
  const xuatDauKyMap = {};

  // Tính Nhập Đầu Kỳ (Tất cả phiếu HOÀN THÀNH <= prevDate)
  phieuNhapHang.forEach(phieu => {
    if (phieu.status === 'completed') {
      const ngayNhap = new Date(phieu.ngayNhap);
      if (ngayNhap <= prevDate) { // <= prevDate
        phieu.products.forEach(p => {
          nhapDauKyMap[p.productId] = (nhapDauKyMap[p.productId] || 0) + p.soLuong;
        });
      }
    }
  });

  // Tính Xuất Đầu Kỳ (Tất cả đơn KHÔNG HỦY <= prevDate)
  allOrdersFlat.forEach(order => {
    if (order.status === 'Đang giao hàng' || order.status === 'Đã giao thành công') {
      const orderDate = parseVNDate(order.date);
      if (orderDate && orderDate <= prevDate) { // <= prevDate
        order.products.forEach(p => {
          xuatDauKyMap[p.code] = (xuatDauKyMap[p.code] || 0) + p.quantity;
        });
      }
    }
  });

  // Tính Tồn Đầu Kỳ Map (chỉ cho các sản phẩm trong danh sách lọc)
  productList.forEach(product => {
    const productId = product.id;
    const totalNhap = nhapDauKyMap[productId] || 0;
    const totalXuat = xuatDauKyMap[productId] || 0;
    tonDauKyMap[productId] = totalNhap - totalXuat;
  });
  // === KẾT THÚC PHẦN THÊM MỚI ===

  // 5. Xây dựng bảng kết quả (Giữ nguyên)
  let tableHTML = `
        <h4 style="text-align: center;">Báo cáo Nhập-Xuất-Tồn từ ${startDateStr} đến ${endDateStr}</h4>
        <table style="width:100%; border-collapse: collapse; margin-top: 15px;">
            <thead>
                <tr>
                    <th style="border: 1px solid #ccc; padding: 8px; background-color: #8c2f39;">Mã SP</th>
                    <th style="border: 1px solid #ccc; padding: 8px; background-color: #8c2f39;">Tên Sản Phẩm</th>
                    <th style="border: 1px solid #ccc; padding: 8px; background-color: #8c2f39;">Tồn Đầu Kỳ</th>
                    <th style="border: 1px solid #ccc; padding: 8px; background-color: #8c2f39;">Nhập Trong Kỳ</th>
                    <th style="border: 1px solid #ccc; padding: 8px; background-color: #8c2f39;">Xuất Trong Kỳ</th>
                    <th style="border: 1px solid #ccc; padding: 8px; background-color: #8c2f39;">Tồn Cuối Kỳ</th>
                </tr>
            </thead>
            <tbody>
    `;

  // 6. Lặp qua từng sản phẩm (SỬA LẠI ĐỂ DÙNG MAP)
  productList.forEach(product => {
    const productId = product.id;

    // SỬA Ở ĐÂY: Lấy từ map thay vì gọi hàm
    const tonDauKy = tonDauKyMap[productId];

    const nhapTrongKy = nhapTrongKyMap[productId] || 0;
    const xuatTrongKy = xuatTrongKyMap[productId] || 0;
    const tonCuoiKy = tonDauKy + nhapTrongKy - xuatTrongKy;

    tableHTML += `
            <tr>
                <td style="border: 1px solid #ccc; padding: 8px;">${productId}</td>
                <td style="border: 1px solid #ccc; padding: 8px;">${product.name}</td>
                <td style="border: 1px solid #ccc; padding: 8px; font-weight: bold;">${tonDauKy}</td>
                <td style="border: 1px solid #ccc; padding: 8px; color: blue;">${nhapTrongKy}</td>
                <td style="border: 1px solid #ccc; padding: 8px; color: orange;">${xuatTrongKy}</td>
                <td style="border: 1px solid #ccc; padding: 8px; font-weight: bold; color: ${tonCuoiKy <= 0 ? 'red' : 'green'};">${tonCuoiKy}</td>
            </tr>
        `;
  });

  tableHTML += `
            </tbody>
        </table>
    `;

  resultDiv.innerHTML = tableHTML;
}

function switchTonKhoTab(tabId, clickedButton) {
  // 1. Ẩn tất cả content
  const contents = document.querySelectorAll("#page-tonkho .admin-tab-content");
  contents.forEach(c => c.classList.remove('active'));

  // 2. Bỏ active tất cả button
  const buttons = document.querySelectorAll("#page-tonkho .admin-tab-button");
  buttons.forEach(b => b.classList.remove('active'));

  // 3. Hiển thị content được chọn
  const tabToShow = document.getElementById(tabId);
  if (tabToShow) {
    tabToShow.classList.add('active');
  }

  // 4. Active button được click
  if (clickedButton) {
    clickedButton.classList.add('active');
  }
}
// Nguồn danh sách từ: thư mục trên raw.githubusercontent.com chứa vi.txt và en.txt (đổi <user>/<repo>/nhánh cho đúng repo của bạn).
// Định dạng file: mỗi dòng một từ; có thể thêm "\t" + nghĩa tiếng Việt (chỉ dùng cho en.txt); dòng bắt đầu bằng # là ghi chú.
export const WORDS_BASE_URL = "https://raw.githubusercontent.com/taiio/vocab/refs/heads/main/";

// Đã có dữ liệu trong trình duyệt thì chỉ tải lại sau chừng này giờ (tải lại vẫn dùng ETag nên file không đổi thì rất nhẹ).
export const WORDS_MAX_AGE_HOURS = 24;

// API dịch nghĩa Anh -> Việt (MyMemory: miễn phí, không cần khóa, có CORS; hạn mức theo ngày).
export const TRANSLATE_URL = "https://api.mymemory.translated.net/get";

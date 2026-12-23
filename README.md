# Quán phở Hệ điều hành

Trang tự học môn Nguyên lý hệ điều hành bằng tiếng Việt, kể qua một phố bán phở.

**Vào học: https://trongngdinh-cpu.github.io/quan-pho-he-dieu-hanh/**

![Quán phở Hệ điều hành](anh-bia.png)

## Có gì trong này

- **Học**: 29 bài ngắn, mỗi màn một ý, có câu hỏi, nối cặp và sắp xếp. Sai câu nào gặp lại câu đó ở cuối bài.
- **Lý thuyết**: 70 mục từ chương 2 tới chương 7, có ghi số slide. Mục nào cũng có hình động tại chỗ, bấm một dòng chữ là hình chạy đúng đoạn đó.
- **Phim**: 8 phim hoạt hình ngắn, tua được.
- **Phòng lab**: 20 mô phỏng bấm được, như điều độ CPU, đồ thị tài nguyên, thay trang, đầu đọc đĩa, bảng FAT, cửa sổ lệnh Linux.

Nội dung: tiến trình và luồng, bế tắc, quản lý bộ nhớ, vào/ra và đĩa, hệ thống file, Linux.

## Chạy trên máy

Trang tĩnh, không cần cài gì. Mở `index.html` bằng trình duyệt, hoặc:

```bash
python3 -m http.server 8000
```

rồi vào http://localhost:8000

## Các file

| File | Việc |
| --- | --- |
| `index.html` | khung trang, giao diện, phần ôn thi |
| `js/app.js` | điều hướng, bài học, tiến độ |
| `js/bai.js`, `js/ly.js` | nội dung bài học và lý thuyết |
| `js/dong.js`, `js/hinh2.js` tới `js/hinh7.js` | máy chạy hình động và hình của từng chương |
| `js/phim.js`, `js/tranh.js` | phim và tranh |
| `js/algo.js`, `js/sims.js` | thuật toán và mô phỏng |

Tiến độ học lưu ngay trong trình duyệt, không gửi đi đâu.

Lý thuyết được viết gọn lại theo slide môn Nguyên lý hệ điều hành và module thực hành của Trường Đại học Thủy lợi. Chuyện quán phở, phần ứng dụng ngoài đời và các bẫy đi thi là phần viết thêm.

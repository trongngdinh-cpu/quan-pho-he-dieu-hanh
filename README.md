# Quán phở Hệ điều hành

Trang tự học môn Nguyên lý hệ điều hành bằng tiếng Việt, kể qua một phố bán phở.

**Vào học: https://trongngdinh-cpu.github.io/quan-pho-he-dieu-hanh/**

![Quán phở Hệ điều hành](anh-bia.png)

## Có gì trong này

- **Học**: 43 bài ngắn và 7 bài ôn, mỗi màn một ý. Chương 1 dành cho người chưa biết gì: CPU, RAM, file, byte từ con số không. Có bài mẫu giải từng bước, câu hỏi, gợi ý, và phần ghi vào vở cuối bài. Nghỉ giữa chừng thì vào lại đúng chỗ.
- **Lý thuyết**: 113 mục từ chương 1 tới chương 7, đã dò với từng slide và module thực hành, có lời giải thích dễ hiểu, ví dụ, phần “vì sao”, và ghi số slide. Mục nào cũng có hình động tại chỗ, bấm một dòng chữ là hình chạy đúng đoạn đó.
- **Ôn thi**: 42 bài tập (đủ mọi bài trong slide) gõ đáp số vào là chấm ngay, có lời giải từng bước; 57 câu tự luận kèm ý trả lời; công thức và bẫy đi thi.
- **Từ điển**: chữ gạch chấm bấm vào là hiện nghĩa tại chỗ.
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
| `js/mau.js`, `js/tu.js` | bài mẫu và từ điển |
| `js/ly2.js`, `js/hinh8.js`, `js/hinh9.js` | lý thuyết và hình động bổ sung |
| `js/bt.js`, `js/luan.js` | bài tập có chấm và câu tự luận |
| `js/dong.js`, `js/hinh1.js` tới `js/hinh7.js` | máy chạy hình động và hình của từng chương |
| `js/phim.js`, `js/tranh.js` | phim và tranh |
| `js/algo.js`, `js/sims.js` | thuật toán và mô phỏng |

Tiến độ học lưu ngay trong trình duyệt, không gửi đi đâu.

Lý thuyết được viết gọn lại theo slide môn Nguyên lý hệ điều hành và module thực hành của Trường Đại học Thủy lợi. Chương 1, chuyện quán phở, phần ứng dụng ngoài đời và các bẫy đi thi là phần viết thêm.

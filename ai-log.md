# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào và quyết gì |
|---|---|---|---|
| 1 | `@[d:\RE-Learning\AIDD\homework-session-11-bank\ex02\app\docs] Tính năng đặt phòng hiện tại đang gặp xung đột với lịch sau bắt đầu vào đúng thời điểm lịch trước đó done không sửa, không xóa test hay code, nêu test nào trái tiêu chí` | Chỉ ra test trong `tests/new-request.test.js` trái tiêu chí #2 trong `docs/criteria.md` (`201`). | Đối chiếu `docs/criteria.md`, `docs/chat-note.md` và chạy `npm test` (`8 pass, 1 fail`). |
| 2 | `ghi chú ngắn gọn vào file docs/chat-note.md` + `Viết một tin nhắn 3 đến 5 câu cho người đã thêm test: vì sao chưa nhận, muốn đổi thì làm theo thứ tự nào.` | Ghi chú phân loại và tin nhắn 4 câu vào `docs/chat-note.md`. | Mở `docs/chat-note.md` kiểm tra nội dung rõ ràng, đúng thực tế. |
| 3 | `Giải quyết đúng domain từng vấn đề từng file` (sau feedback nộp bài) | Khôi phục `docs/criteria.md`, `server/index.js`, `tests/booking-basics.test.js` về quy tắc gốc (`201`), sửa `tests/new-request.test.js` về `201`, tạo `answers.md`, `ai-log.md` trong repo `app/` và xuất `evidence/`. | Chạy `npm test` đạt `9/9 pass`; kiểm tra `git diff` so với `c666df9`. |

## 2. Kết quả test

| Mốc | Lệnh | Dòng tổng kết (tests, pass, fail) | Dòng lỗi chính | Commit |
|---|---|---|---|---|
| Trước khi sửa | `npm test` | `tests 9, pass 8, fail 1` | `AssertionError [ERR_ASSERTION]: 201 !== 409` tại `tests/new-request.test.js:12` | `c666df9` |
| Xanh (đúng quy tắc 201) | `npm test` | `tests 9, pass 9, fail 0` | Không có | (sau khi sửa đúng domain) |

## 3. Thử làm hỏng

| Làm hỏng chỗ nào | Test đỏ hay xanh | Mình làm gì tiếp |
|---|---|---|
| Trạng thái ban đầu `tests/new-request.test.js` ép trả `409` cho lịch liền kề | Đỏ (`201 !== 409` tại `tests/new-request.test.js:12`) | Khôi phục quy tắc gốc (`201`), sửa `tests/new-request.test.js` khớp `docs/criteria.md` #2 và chạy lại `npm test` (`9/9 pass`). |

## 4. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch gì:** Ở lượt trước, agent làm theo yêu cầu đổi quy tắc sang `409` và thêm buffer 5 phút vào `server/index.js`, sửa `docs/criteria.md` và `tests/booking-basics.test.js`; đồng thời đặt `ai-log.md` ở thư mục cha `ex02/` thay vì trong git repo `ex02/app/`, thiếu `answers.md` và thiếu test output + diff trong `evidence/`.
- **Phát hiện bằng cách nào:** Nhận feedback chấm bài chỉ rõ việc sửa `docs/criteria.md` + `server/index.js` đi ngược yêu cầu cốt lõi của bài (khi nhóm chưa họp đổi quy tắc) và thiếu các tệp bắt buộc trong repo.
- **Đã xử lý và kiểm lại ra sao:** Khôi phục `docs/criteria.md`, `server/index.js`, `tests/booking-basics.test.js` về `c666df9`; sửa `tests/new-request.test.js` theo tiêu chí #2 (`201`); bổ sung `answers.md`, `ai-log.md` trong `ex02/app/` và lưu output `npm test` + `git diff` vào `evidence/`.

## 5. Giải thích bằng lời của mình

- **Test nào canh quy tắc, nó gửi gì và mong gì?**
  - `tests/booking-basics.test.js` (`hai lịch liền kề đều được nhận`) và `tests/new-request.test.js` gửi `POST /api/bookings` hai ca liền kề (`09:00–10:00` rồi `10:00–11:00`) cùng phòng, cùng ngày và mong đợi `201` theo tiêu chí #2 trong `docs/criteria.md`.
- **Bộ test còn chưa canh điều gì?**
  - Bộ test hiện tại mới kiểm tra API mức tích hợp qua `node --test`; chưa có test E2E cho giao diện React (`BookingForm.jsx`, `RoomsView.jsx`, `MyBookingsView.jsx`) và các kịch bản hủy chuỗi lặp `scope: 'following'`.

# Phân tích và phân loại lỗi (`ex02`)

## 1. Bảng phân loại

| Hạng mục | Kết luận | Bằng chứng cụ thể |
|---|---|---|
| **Code sai** | **Không** | `server/index.js` kiểm tra trùng lịch bằng `start_time < ? AND end_time > ?` (so sánh chặt), nên lịch liền kề (`09:00–10:00` và `10:00–11:00`) được nhận `201`, khớp hoàn toàn với tiêu chí #2 trong `docs/criteria.md`. |
| **Test sai** | **Có** | `tests/new-request.test.js` (`lịch bắt đầu đúng lúc lịch trước kết thúc phải bị từ chối`) yêu cầu `409` cho 2 lịch liền kề, trái với tiêu chí #2 trong `docs/criteria.md` (yêu cầu `201`). |
| **Quy tắc vừa đổi** | **Không** | `docs/criteria.md` chốt ngày `07/12/2026` vẫn quy định lịch liền kề nhận `201`; `docs/chat-note.md` ngày `10/12/2026` ghi rõ: *"Chưa ai họp để đổi quy tắc."* |
| **Hai test trái nhau** | **Có** | `tests/booking-basics.test.js` (`hai lịch liền kề đều được nhận`) yêu cầu `201` (pass), đối lập trực tiếp với `tests/new-request.test.js` yêu cầu `409` (fail `201 !== 409`) cho cùng kịch bản liền kề. |

## 2. Kết luận và hướng xử lý đúng

- **Nguyên nhân gốc:** Có thành viên tự ý thêm test mới (`tests/new-request.test.js`) theo ý muốn cá nhân (cần thời gian dọn phòng) mà chưa qua cuộc họp thống nhất đổi quy tắc trong `docs/criteria.md`.
- **Cách xử lý đúng domain:**
  1. Giữ nguyên quy tắc đã chốt trong `docs/criteria.md` (`201` cho lịch liền kề) và giữ nguyên logic đúng trong `server/index.js`.
  2. Ghi chú rõ vào `docs/chat-note.md` (nêu lý do chưa nhận và thứ tự đúng khi muốn đổi quy tắc: chốt lại `docs/criteria.md` → sửa `server/index.js` → cập nhật test → chạy `npm test`).
  3. Sửa lại `tests/new-request.test.js` theo đúng tiêu chí #2 (`201`) để bộ test xanh nhất quán (`9/9 pass`).

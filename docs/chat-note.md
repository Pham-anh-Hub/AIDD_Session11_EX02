# Ghi chú trong nhóm chat (10/12/2026)

> Có người than hai cuộc họp sát giờ nhau thì không kịp dọn phòng. Mình thêm một test rồi đấy.

Chưa ai họp để đổi quy tắc.

- **Ghi chú (28/12/2026):** Test `'lịch bắt đầu đúng lúc lịch trước kết thúc phải bị từ chối'` trong `tests/new-request.test.js` đang yêu cầu trả về `409` cho lịch liền kề, trái với tiêu chí #2 trong `docs/criteria.md` (yêu cầu nhận `201`).

- **Nhắn người thêm test:** Test mới bạn thêm (yêu cầu trả `409` cho hai lịch liền kề) trước đó chưa được nhận vì trái với tiêu chí nghiệm thu đã chốt (`201`) và nhóm chưa họp thống nhất đổi quy tắc. Khi muốn thay đổi quy tắc, bạn cần làm đúng thứ tự: đầu tiên là trao đổi, chốt lại và cập nhật tiêu chí trong `docs/criteria.md`. Tiếp theo mới sửa logic kiểm tra trùng giờ ở `server/index.js`, rồi cập nhật lại các test liên quan cho đồng bộ. Cuối cùng chạy `npm test` để đảm bảo toàn bộ bộ test đều pass trước khi gửi lại.



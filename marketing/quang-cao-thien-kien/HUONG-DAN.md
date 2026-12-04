# Bộ quảng cáo "Thiên kiến tiêu cực": 3 bài, 12 ảnh

## Ý tưởng
Người xem dừng lại vì **điều có thể mất**, nhiều hơn vì điều tốt đẹp. Mỗi quảng cáo mở bằng một rủi ro có thật với trưởng nhóm, rồi mới đưa ra cách Sport Share xử lý. Bộ này **không gây phẫn nộ**: chỉ nói tới tiền bị hụt, hội lục đục vì tiền, và tiền sân vẫn phải trả khi người không đến.

| Mẫu | Điều đang bị đe dọa | Ảnh 1 (câu móc) | Ảnh 2 | Ảnh 3 | Ảnh 4 |
|---|---|---|---|---|---|
| **QC1** | Tiền trưởng nhóm phải tự bù | **−2.880.000đ mỗi năm** | 4 cách 20K biến mất | Chặn thất thoát (màn hình công nợ, VietQR) | Kêu gọi + QR |
| **QC2** | Hội tan vì tiền không rõ ràng | **3 sai lầm có thể làm tan cả một hội** | 3 sai lầm trưởng nhóm hay mắc | Hội bền là hội tiền rõ ràng | Kêu gọi + QR |
| **QC3** | Tiền sân khi người không đến | **Sân đặt rồi. 2 người không đến.** | Kịch bản quen thuộc (dòng thời gian) | Biết trước ai đi (màn hình vote) | Kêu gọi + QR |

Mỗi thư mục `quangcaoN/` gồm 4 ảnh dọc 1080 × 1350 (`anhquangcaoN.1` → `N.4`) và `quangcaoN.txt` (văn bản chính, 3 tiêu đề, mô tả, nút, link có UTM).

## Cách chạy trên Ads Manager
1. Trong chiến dịch **Lưu lượng truy cập** hiện có (hoặc tạo mới), thêm **nhóm quảng cáo** tên `Thien-kien-tieu-cuc`. Giữ nguyên đối tượng như bộ trước để so sánh công bằng.
2. **Tối ưu:** Lượt xem trang đích (Pixel 1175939798288632 đã chạy).
3. Tạo **3 quảng cáo**, định dạng **Băng chuyền (Carousel)**, 4 thẻ theo đúng thứ tự .1 → .4:
   - Mỗi thẻ đều dùng chung link trong file `.txt`.
   - **Tắt** "Tự động hiển thị thẻ có hiệu quả tốt nhất trước", để câu móc ở thẻ 1 luôn hiện đầu tiên.
4. Chạy song song với 3 mẫu cũ (bộ `quang-cao-meta`) khoảng **4–5 ngày**. So sánh **CTR** và **giá mỗi lượt xem trang đích**: mẫu nào rẻ hơn thì dồn ngân sách cho mẫu đó.

## Đã kiểm tra để tránh lỗi chính sách Meta
- **Không gắn đặc điểm cá nhân cho người xem**, ví dụ "Bạn đang nợ…" hay "Bạn bị lỗ…". Nội dung nói về "trưởng nhóm" hoặc tình huống chung.
- **Con số −2.880.000đ ghi rõ là ví dụ minh họa** ngay trên ảnh (20.000đ × 12 buổi × 12 tháng). Không có thống kê bịa đặt.
- Ảnh app là màn hình thật, các tính năng nhắc tới đều có trong app.
- Chỉ dùng cảm xúc lo lắng ở mức "điều có thể mất", không hù dọa, không công kích ai.

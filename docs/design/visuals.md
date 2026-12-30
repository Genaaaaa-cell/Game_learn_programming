# LOST SIGNAL · Bảng mẫu giao diện

Mở `/ui` bằng `npm run dev` để so sánh phòng tối và sáng ở cùng kích thước. Trang này không xuất hiện trong bản build. Dùng Tab để kiểm tra viền chọn, rê chuột lên bóng đèn để đọc tooltip, bấm Gợi ý rồi Escape để đóng. Nút Đặt lại ở bảng mẫu bị khóa và nút Đang xử lý không nhận lệnh. Dùng `/play` để xem Terminal và trạng thái thực tế của bản mô phỏng.

| Thành phần | Quy ước |
| --- | --- |
| Thương hiệu tạm | LOST SIGNAL, chữ Orbitron đậm, biểu tượng tín hiệu hình thoi bị ngắt. Không phải logo thương mại cuối cùng. |
| Robot | Vỏ sáng, bánh xích, mặt kính, hai mắt, mũi tên tam giác bên phải. Góc nhìn từ trên, mặt robot được vẽ nghiêng để thấy hướng. |
| Đích và vật cản | Pha lê có mặt cắt và vòng chân; tường có sọc chéo, nan ngang và cạnh dày. Sàn ô vuông có đinh ở góc. Không dùng màu làm dấu hiệu duy nhất. |
| Điện | Mất điện: nền xanh đen, sàn thép xám, pha lê còn sáng. Có điện: sàn sáng, viền phát sáng và chữ Hoàn thành mẫu. Chọn Mẫu → Hoàn thành ở Terminal để xem, không phải xác nhận bài làm. |
| Màu | Nền `#09111e`, khung `#101824`, viền `#2a3c53`, chữ `#f4f8ff`, nút chính `--main: #68f3dc`, lỗi `#ff9cac` có biểu tượng cảnh báo, thành công `#94f7a5` có dấu kiểm. |
| Chữ, kích thước | Be Vietnam Pro 16px cho nội dung, 14px cho điều khiển; Space Grotesk cho nhãn kỹ thuật, Consolas/monospace 17px cho Python. Nút cao tối thiểu 44px, bo 8px; khung bo 14px, viền 1px, khoảng cách co giãn 14–32px. |

## Nguồn và quyền sử dụng

- [Tranh nền](../../public/images/station.webp) tạo riêng cho Sprint 0 bằng công cụ tạo ảnh AI (Nano Banana), chuyển sang WebP. Không dùng nhân vật hoặc ảnh tham chiếu bên ngoài. Quyền sử dụng theo điều khoản dịch vụ tạo ảnh, chưa xác lập độc quyền thương mại.
- [Logo](../../public/signal.svg), [robot và pha lê](../../src/components/game/Board.tsx), [sàn, tường và ánh sáng](../../src/styles/board.css) vẽ riêng bằng SVG/CSS, không lấy sprite bên thứ ba.
- Biểu tượng [Lucide](https://lucide.dev/license) theo giấy phép ISC và MIT áp dụng cho từng phần. Be Vietnam Pro, Space Grotesk, Orbitron qua Fontsource, SIL Open Font License 1.1. Dùng bản cài nội bộ, không tải phông từ mạng khi chơi. Giữ thông tin giấy phép khi phân phối.

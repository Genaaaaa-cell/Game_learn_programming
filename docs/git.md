# Quy ước Git

1. Kiểm tra `git status -sb` và nhánh trước khi sửa. Giữ thay đổi ngoài phạm vi. Không đổi cấu hình Git, remote hoặc triển khai. Mặc định chỉ làm việc cục bộ; [backlog](sprints/backlog.md) chưa phải issue đã đăng.
2. Khi được phép tạo nhánh, đặt tên `<loại>/<mã>-<mô-tả-ngắn>`, ví dụ `feature/S0-04-frontend`, `fix/S0-12-editor`. Không làm trực tiếp trên `main`.
3. Mỗi commit giải quyết một mục tiêu: `feat: khởi tạo giao diện web`, `fix: giữ code khi đặt lại`, `docs: mô tả luồng chơi`. Kiểm tra `git diff --cached` trước khi commit; giữ lockfile, loại bí mật, thư viện và đầu ra build.
4. Gửi review kèm mã task, phạm vi, cách thử, kết quả lệnh, ảnh nếu đổi giao diện và phần chưa kiểm tra. Người review đối chiếu tiêu chí, thử lại luồng liên quan và yêu cầu sửa nếu thiếu bằng chứng.
5. Chỉ commit, push, merge hoặc đăng issue khi chủ dự án yêu cầu rõ từng thao tác và nhánh liên quan. Review đạt không đồng nghĩa được phép merge.

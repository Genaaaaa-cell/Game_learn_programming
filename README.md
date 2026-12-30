# Game_learn_programming

## Chạy thử LOST SIGNAL · Sprint 1

**Robot di chuyển bằng lệnh mẫu TypeScript, không phải bằng Python trong editor.** Pha lê là bản đồ mặc định. Góc rẽ là bản đồ kỹ thuật dùng để thử va chạm, chưa phải màn chơi được mở khóa. Chưa có Python runtime, chấm qua màn, tự phát lại, gợi ý thích ứng hoặc tài khoản. Mục tiêu hai phòng và tiêu chí 4/5 thuộc giai đoạn sau.

### Khởi động trên máy tính

Dùng Node.js 26.13.1 và npm 11.20.0 như bản kiểm tra. Mở terminal ở thư mục gốc của bản mã nguồn có `package-lock.json`, chạy:

```sh
npm ci
npm run dev
```

Mở địa chỉ **Local** do Vite in ra (thường là `http://localhost:5173/`). Dừng bằng `Ctrl+C`. **Dùng `npm run dev`**: bản build sản xuất không hiện bộ thử và bản đồ kỹ thuật. Bản gốc `57becb9` chưa bao gồm các thay đổi Sprint 1.

1. Trang đầu → **Bắt đầu chơi** → chọn mức hỗ trợ → **Tiếp tục** → **Vào phòng**, hoặc mở thẳng `/play`.
2. **Bên trái:** chọn bản đồ ở đầu trang. Nhập **Số bước** có dấu, bấm **Đi** hoặc **Rẽ phải**. Số âm là lùi, không đổi hướng. Với **Chạy chuỗi mẫu**, danh sách bên cạnh quyết định các lệnh, không dùng số vừa nhập. Dòng đang chạy được tô trên dải **Lệnh mẫu**; Terminal ghi kết quả từng lệnh. Mỗi lần chạy tiếp tục từ vị trí hiện tại.
3. **Bên phải:** sửa `move(1)` thành `move(7)`, bấm **Xem trước code** hoặc `Ctrl+Enter` để gửi nội dung đúng một lần, không điều khiển robot. `Ctrl+Z`/`Ctrl+Y` hoàn tác/làm lại. Dùng **Nhật ký mẫu** để quay về kết quả engine. Bộ chọn trạng thái minh họa Sprint 0 chỉ hiện trước khi chạy mẫu hoặc sau khi đặt lại.
4. **Đặt lại** hủy ngay lượt đang phát, đưa robot về vị trí và hướng ban đầu, giữ code, hỗ trợ và lịch sử. Đổi bản đồ cũng hủy lượt. **Xem lại hành trình** tách riêng lệnh mẫu và code xem trước. Trong **Cài đặt** có giảm chuyển động và khôi phục code mẫu riêng. Rời phòng hoặc tải lại sẽ xóa lịch sử. `/ui` là bảng mẫu ở chế độ dev.

### Ba demo nhanh

| Tình huống | Thao tác từ điểm xuất phát | Kết quả |
| --- | --- | --- |
| [Đến pha lê](docs/screenshots/s1-crystal.png) | Pha lê → Đi 3 ô → Chạy chuỗi mẫu | `(5,2)` nhìn phải, 3/3; editor vẫn là `move(7)` nếu đã sửa. |
| [Va tường rồi rẽ](docs/screenshots/s1-corner.png) | Góc rẽ → Va tường rồi rẽ → Chạy chuỗi mẫu | 3/99 gặp tường, rẽ tại chỗ, đi 2/2 tới `(5,4)` nhìn xuống. Chọn **Đi – rẽ – đi** sau khi đặt lại để so sánh tuyến không va chạm. |
| [Hủy và chạy lại](docs/screenshots/s1-cancel.png) | Tắt giảm chuyển động, đặt lại, chạy chuỗi Góc rẽ; khi tới `(3,2)` bấm Đặt lại rồi Rẽ phải | `(2,2)` nhìn xuống. Lịch sử ghi **Đã hủy** cho lượt cũ, **Đã chạy xong** cho lượt mới. |

![Robot gặp tường rồi tiếp tục chạy hai lệnh còn lại](docs/screenshots/s1-corner.png)

### Kiểm tra và tài liệu

```sh
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run build
```

`npm run test:browser` chạy thêm các kiểm thử thành phần React trong **Google Chrome và Microsoft Edge đã cài trên máy** (headless, không cần khởi động Vite riêng). Không có một trong hai trình duyệt thì chưa đủ điều kiện xác minh ma trận. `npm run format` ghi lại định dạng. `npm run test` chạy Vitest một lần. Bản build nằm trong `dist/`; khi tự lưu trữ cần chuyển các tuyến SPA như `/play` về `index.html`.

- [Yêu cầu, phạm vi và luật chơi](docs/requirements/product.md) · [14 ca kiểm thử bản hai phòng](docs/requirements/acceptance.md)
- [Luồng, tám phác thảo và quyết định thử nghiệm](docs/design/flow.md) · [Bảng mẫu và nguồn hình ảnh](docs/design/visuals.md)
- [Cấu trúc hiện tại và dữ liệu runtime](docs/architecture/runtime.md) · [Quy ước Git](docs/git.md)
- [Sprint 1: kết quả M01–M16, minh chứng và bàn giao](docs/sprints/sprint-1.md) · [Kết quả chạy sạch](docs/sprints/s1-tests.txt)
- [15 phiếu Sprint 0](docs/sprints/backlog.md) · [Biên bản Sprint 0](docs/sprints/review.md)

### Ảnh lưu từ Sprint 0

| [Trang đầu](docs/screenshots/home.png) | [Phòng Pha lê](docs/screenshots/play.png) | [Lỗi mẫu](docs/screenshots/error.png) |
| --- | --- | --- |
| ![Trang đầu](docs/screenshots/home.png) | ![Phòng Pha lê](docs/screenshots/play.png) | ![Lỗi mẫu không phụ thuộc nội dung](docs/screenshots/error.png) |

## 1. Giới thiệu dự án

Người chơi lập trình một robot khám phá trạm nghiên cứu mất liên lạc. Mỗi lệnh tạo ra thay đổi nhìn thấy được. Người chơi thử, quan sát, dự đoán và tự sửa chương trình thay vì xem lời giải rồi chép lại.

**Câu hỏi cần kiểm chứng:** Người chưa học Python có thể tự khám phá ý nghĩa của tham số và thứ tự câu lệnh qua hai căn phòng không?

Bản thử hướng đến người mới, chạy trên trình duyệt máy tính với giao diện tiếng Việt. Bản đồ 2D nằm bên trái, trình soạn thảo Python bên phải, phản hồi và kết quả bên dưới code. `move(n)` và `turn_right()` là các hàm do game cung cấp, không phải hàm có sẵn của Python.

- **Pha lê:** tìm hiểu con số trong `move()` và đến pha lê bằng một lệnh di chuyển từ điểm xuất phát.
- **Góc rẽ:** kết hợp di chuyển và xoay phải theo đúng thứ tự. Không bắt buộc tìm đường ngắn nhất.
- **Cảnh kết:** dự đoán bằng lời cách điều khiển hai robot dùng chung chương trình. Có thể bỏ qua, không chấm điểm. Chưa triển khai màn chơi hai robot.

**Thiết kế 1.0 ngày 30/12/2026:** Đã có giao diện và engine lệnh mẫu; chưa có bản thực thi Python. Bản thử không yêu cầu tài khoản, máy chủ lưu bài hay bảng xếp hạng.

### Bố cục màn hình chơi — LOST SIGNAL

Trạng thái ban đầu của **01. PHÒNG PHA LÊ** trên máy tính:

```text
┌────────────────────────────────────────────────────────────────┐
│ ◈ LOST SIGNAL   │ 01. PHÒNG PHA LÊ              💡 Gợi ý    ⚙  │
├──────────────────────────────────────┬─────────────────────────┤
│                                      │ PYTHON            ●     │
│  NHIỆM VỤ                            ├─────────────────────────┤
│  Đưa robot đến viên pha lê.          │                         │
│                                      │  1   move(1)            │
│  ┌────────────────────────────────┐  │  2                      │
│  │                                │  │  3                      │
│  │    □   □   □   □   □   □       │  │  4                      │
│  │                                │  │  5                      │
│  │    □   🤖  □   □   💎  □       │  │                         │
│  │                                │  ├─────────────────────────┤
│  │    □   □   □   □   □   □       │  │ [▶ Chạy]   [↻ Đặt lại] │
│  │                                │  ├─────────────────────────┤
│  └────────────────────────────────┘  │ TERMINAL                │
│                                      │                         │
│  ● Robot đang chờ lệnh               │ > Đang chờ lệnh...      │
│                                      │                         │
├──────────────────────────────────────┴─────────────────────────┤
│  HỆ THỐNG: ONLINE                CHƯƠNG 01 — TÍN HIỆU BỊ MẤT  │
└────────────────────────────────────────────────────────────────┘
```

- **Cột trái:** nhiệm vụ, bản đồ 6 cột × 3 hàng và trạng thái robot. Ở hàng giữa, robot xuất phát tại cột 2, nhìn sang phải. Pha lê ở cột 5, cách robot 3 bước. Cột 1 còn trống để thử đi lùi.
- **Cột phải:** trình soạn thảo Python có số dòng, thanh điều khiển và Terminal. Khi báo lỗi, giữ bản đồ và nút chạy trong tầm nhìn.
- **Điều khiển:** `Chạy` là nhãn ban đầu. Nút này đổi thành `Lặp lại lệnh cuối` hoặc `Chạy lại từ đầu` theo trạng thái code. `Đặt lại` là nút riêng, không thay thế thao tác chạy lại từ đầu.

**Câu hỏi ban đầu (đã có [phương án thử cho Sprint 0](docs/design/flow.md), chưa phê duyệt cuối):** `Đặt lại` chỉ đưa robot về vị trí xuất phát hay còn khôi phục code mẫu và xóa lịch sử? Bản phác thảo cũng chưa chỉ định vị trí nút `Xem lại hành trình`.

## 2. Cấu trúc thư mục (Project Structure)

Đây là cấu trúc mục tiêu, không phải danh sách tệp đã có. `package.json` và các thư mục đang dùng đã được tạo. Xem [cấu trúc thực tế](docs/architecture/runtime.md).

```text
Game_learn_programming/
├── docs/
│   ├── design/
│   ├── requirements/
│   ├── sprints/
│   └── architecture/
├── public/
│   ├── images/
│   ├── icons/
│   └── assets/
├── src/
│   ├── app/
│   ├── assets/
│   │   ├── robot/
│   │   ├── environment/
│   │   └── illustrations/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── game/
│   ├── features/
│   │   ├── game/
│   │   ├── editor/
│   │   ├── terminal/
│   │   └── tutorial/
│   ├── engine/
│   │   ├── simulation/
│   │   ├── commands/
│   │   └── validation/
│   ├── levels/
│   ├── pages/
│   ├── routes/
│   ├── hooks/
│   ├── types/
│   ├── styles/
│   ├── utils/
│   └── workers/
├── tests/
└── package.json
```

## 3. Kiến trúc phân tầng (Layer Architecture)

| Khu vực | Trách nhiệm |
| --- | --- |
| `docs/` | `design/` lưu kịch bản và bản đồ; `requirements/` lưu yêu cầu và tiêu chí nghiệm thu; `sprints/` theo dõi từng đợt làm việc; `architecture/` ghi các quyết định kỹ thuật. |
| `public/` | Chứa ảnh, biểu tượng và tài nguyên tĩnh được phục vụ trực tiếp qua URL. |
| `src/assets/` | Chứa hình robot, môi trường và minh họa được mã nguồn nhập vào. Tránh lưu trùng với `public/`. |
| `src/app/`, `src/pages/`, `src/routes/` | Khởi tạo ứng dụng, ghép các màn hình và điều hướng giữa chúng. |
| `src/components/` | `ui/` chứa điều khiển dùng chung; `layout/` bố trí các vùng; `game/` hiển thị bản đồ, robot và hiệu ứng. Không tự quyết định qua màn. |
| `src/features/` | `game/` điều phối lượt chơi; `editor/` quản lý code và dòng đã chạy; `terminal/` hiển thị kết quả, lỗi và lịch sử; `tutorial/` quản lý chế độ hỗ trợ và gợi ý. |
| `src/workers/` | Chạy Python thật trên luồng riêng, nhận yêu cầu chạy hoặc dừng và trả về lệnh kèm dòng nguồn hoặc thông tin lỗi. |
| `src/engine/` | `commands/` kiểm tra lệnh và đối số; `simulation/` tính vị trí, hướng và va chạm; `validation/` xét điều kiện qua màn từ kết quả mô phỏng. Không phụ thuộc giao diện hay tốc độ hoạt ảnh. |
| `src/levels/` | Khai báo bản đồ, biến thể, điểm xuất phát, hướng, tường, đích và mục tiêu riêng của từng phòng. |
| `src/hooks/`, `src/types/`, `src/styles/`, `src/utils/` | Chứa logic giao diện tái sử dụng, kiểu dữ liệu, định dạng hiển thị và hàm tiện ích dùng chung. |
| `tests/` | Kiểm tra luật di chuyển, chuyển trạng thái, chấm màn và các tình huống tích hợp. |
| `package.json` | Khai báo thông tin dự án, phụ thuộc và lệnh phát triển, kiểm thử, đóng bản khi khởi tạo web. |

### Kiến trúc hệ thống

```mermaid
flowchart TD
    Player["Người chơi"] --> Editor["Python Editor"]
    Editor --> Runtime["Python Runtime (Web Worker)"]
    Runtime --> Commands["Command Events"]
    Commands --> Engine["Game Engine"]
    Engine --> Renderer["Game Renderer"]
    Engine --> Validator["Level Validator"]
    Renderer --> Animation["Robot Animation"]
    Validator --> Result["Kết quả màn chơi"]
    Animation --> Feedback["Feedback System"]
    Result --> Feedback
```

### Luồng xử lý một lượt chạy

1. Trình soạn thảo xác định phần code cần chạy. Tính năng điều phối chọn vị trí bắt đầu và ngăn hai lượt chạy chồng nhau.
2. Luồng Python trả về các lệnh gắn với dòng nguồn. Bộ mô phỏng áp dụng từng lệnh lên bản đồ, ghi vị trí và hướng trước/sau, số bước yêu cầu và thực tế, nguồn từ code hay nút lặp.
3. **Game Renderer** và **Level Validator** cùng đọc kết quả từ **Game Engine**. Renderer dùng dữ liệu từng bước để phát hoạt ảnh robot và tô sáng dòng tương ứng. Validator xét điều kiện qua màn từ trạng thái và lịch sử mô phỏng, không phụ thuộc vào tốc độ phát. Tua nhanh hoặc xem lại không làm đổi kết quả.
4. **Feedback System** đồng bộ thông báo với bước đang hiển thị và kết quả xét màn. Ví dụ, khi `move(99)` bị tường chặn sau 3 ô, người chơi thấy “Robot đã đi 3/99 ô thì gặp tường”. Robot vẫn thực hiện lệnh tiếp theo, nhưng lượt chạy này không đủ điều kiện qua màn.

**Giới hạn thực thi:** Luồng riêng giúp giao diện phản hồi nhưng không đủ để cô lập code người chơi. Trước khi mở bản thử, cần giới hạn cú pháp, thời gian, số bước và đầu ra; ngăn truy cập tùy ý vào trang, dữ liệu ứng dụng, tệp và mạng; cho phép dừng và khởi tạo lại môi trường Python.

## 4. Lộ trình triển khai (Development Roadmap)

Thực hiện theo thứ tự và chỉ chuyển giai đoạn khi đạt tiêu chí nghiệm thu.

| Giai đoạn | Sản phẩm và điều kiện hoàn thành |
| --- | --- |
| 1. Chốt bản đồ và trạng thái | Hai bản đồ chính, mỗi phòng một biến thể, bố cục, lời hướng dẫn và bảng chuyển trạng thái. Diễn lại được trên giấy các lượt giải đúng, lặp tay và đi thừa tới tường. |
| 2. Kiểm chứng Python và robot | Chạy Python thật trên lưới tối giản. Kiểm tra chạy phần mới, lặp, sửa code, va tường, lỗi và dừng chương trình không kết thúc. Chưa đầu tư mỹ thuật khi chưa đạt. |
| 3. Hoàn thiện Pha lê | Có hoạt ảnh, bật điện, bản ghi, thử thách rút gọn, hai chế độ hỗ trợ và bản đồ biến thể. Đạt P1–P4. |
| 4. Hoàn thiện Góc rẽ và cảnh kết | Giới thiệu lệnh rẽ đúng lúc, tự kiểm tra từ đầu, xem lại và tua nhanh. Đạt G1–G5; chơi hết hai phòng kể cả khi bỏ qua dự đoán. |
| 5. Kiểm thử và đóng bản | Đạt P1–P4, G1–G5 và C1–C5 trên môi trường thử. Kiểm tra bàn phím, tiếng Việt, độ tương phản, đường dẫn và đặt lại phiên. Chuẩn bị năm phiếu quan sát, giữ nguyên phiên bản trong đợt thử. |
| 6. Quan sát và quyết định | Tổ chức năm lượt riêng với người chưa học Python, ghi kết quả, chọn tối đa ba vấn đề ưu tiên và quyết định bước tiếp theo. |

**Tiêu chí tự hoàn thành:** Vượt cả hai phòng, không xem lời giải hoàn chỉnh ở bất kỳ phòng nào và không được người tổ chức chỉ cách. Gợi ý trong game, thẻ lệnh, tua nhanh và xem lại hành trình đều được phép. Tốc độ và câu trả lời cuối không ảnh hưởng kết quả.

- **4–5 người đạt:** bắt đầu thiết kế chi tiết màn hai robot.
- **0–3 người đạt:** sửa điểm kẹt phổ biến nhất, kiểm thử lại và thử với nhóm mới.

Chưa có dữ liệu quan sát. Không thay đổi tiêu chí sau khi thấy kết quả.

## 5. Quy tắc phát triển (Development Rules)

### Quản lý thay đổi

- Mặc định chỉ tạo hoặc sửa tệp trong phạm vi công việc trên máy local. Giữ nguyên các thay đổi không liên quan của người khác.
- **Không tự ý push hoặc merge vào `main`.** Chỉ commit, merge hoặc push khi chủ dự án yêu cầu rõ thao tác và nhánh liên quan.
- Không tự ý thay đổi cấu hình Git, remote hoặc triển khai lên môi trường chính thức.
- Sau mỗi lần làm việc, báo cáo những tệp đã thay đổi, kết quả kiểm tra và vấn đề còn tồn tại. Không đánh dấu đạt nếu chưa kiểm chứng.

### Giữ đúng trải nghiệm học

- Lần đầu chạy từ điểm xuất phát. Viết thêm dòng thì chỉ chạy phần mới. Không sửa code thì cho lặp lệnh cuối, không tự chèn dòng. Sửa hoặc xóa dòng đã chạy thì giữ robot đứng yên đến khi người chơi bấm **Chạy lại từ đầu**.
- Tách lịch sử khám phá khỏi lượt kiểm tra. Đi quá tường thì ghi số ô thực đi và tiếp tục lệnh sau, nhưng không công nhận lượt đó. Lùi không đổi hướng. Chấm theo hành vi, không so khớp nguyên văn đáp án.
- **Pha lê:** tách trạng thái lấy pha lê khỏi mở cửa. Nếu chưa đạt bằng một lệnh di chuyển từ đầu, giữ bản ghi và để người chơi tự sửa, tự chạy lại. Không tính nhiều lệnh ghép bằng dấu chấm phẩy là một lệnh.
- **Góc rẽ:** giới thiệu `turn_right()` ngay khi không thể đi thẳng ở góc. Đến đích bằng từng dòng thì tự chạy lại toàn bộ code từ đầu. Không phát lại thừa nếu chương trình vừa chạy trọn vẹn từ đầu và đã đạt.
- Chỉ chủ động gợi ý khi người chơi cho phép và kẹt cùng chỗ hai lần liên tiếp. Không tự sửa code hay tự mở đáp án. Sau khi người chơi chọn xem lời giải đầy đủ, chuyển sang bản đồ biến thể để họ tự áp dụng.

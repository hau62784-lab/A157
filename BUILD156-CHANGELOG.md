# AutoPick Pro v6.6.12 – Build 156
## Smart Assignment & Multi-Select Single

**Trạng thái: release candidate, chưa xác minh trên iOS hoặc backend được cấp quyền.**

### Thay đổi so với Build 155

- Giữ phiên bản 6.6.12; đồng bộ số build 156 cho Info.plist, project.yml, agent, workflow, tên artifact và các assertion metadata.
- Assignment: thay alert cũ bằng modal dạng page sheet có danh sách cuộn, chọn từng đơn/chọn tất cả, mặc định chọn tất cả, tổng lựa chọn và hai hành động chính `PICK n ĐƠN · BATCH` / `Bỏ qua`. Có thông tin từng đơn, hướng chung, tổng tiền công/COD. Nếu thiếu dữ liệu hoặc request context, khóa PICK. Không bật nhận một phần chùm chưa được backend xác minh. Đường dẫn tương thích cũ cho history và mode test vẫn giữ nguyên.
- Single: tách thành viên chùm Server thành từng mã delivery order; một danh sách duy nhất, không trùng ID. ID trùng nguồn ưu tiên hiển thị thông tin nguồn Server nhưng khóa thao tác. Chùm không hợp lệ được đánh dấu; bản ghi không có mã delivery hợp lệ không được đưa vào danh sách có thể chọn. Tiền công đọc từ trường thu nhập riêng, COD từ dữ liệu thành viên hoặc đối chiếu `ref_order_id` với `orders.order_id`. Chỉ dùng tổng của parent khi parent thực sự có một đơn. Không coi shipping_fee là tiền công. Dữ liệu thiếu là null/Chưa xác định; giá/khoảng cách chưa rõ xếp sau giá/khoảng cách đã biết theo lựa chọn sắp xếp.
- Single: checkbox trên từng thẻ, chọn/bỏ chọn tất cả đơn khả dụng, thanh cố định phía dưới hiển thị số lượng, tổng tiền công/COD, bỏ chọn, PICK BATCH. Lưu lựa chọn theo ID khi refresh cùng chế độ và loại bỏ khi không khả dụng. Chuyển mode xóa lựa chọn tránh dùng snapshot cũ. Đơn ngoài ngưỡng vẫn hiển thị. Bấm PICK một hoặc nhiều đơn lẻ độc lập đi qua cùng Batch engine, không thêm endpoint. Đơn thuộc chùm chưa có bằng chứng hệ thống cho nhận riêng nên vẫn hiển thị nhưng không thể chọn/gửi.
- Bộ lọc: thông tin Single theo từng thành viên; dùng khoảng cách gốc (m) để so ngưỡng; dùng cache hướng hiện có. Giữ cơ chế cập nhật filter độc lập và tức thì. Không đổi thuật toán auto-pick Single (auto vẫn dùng đường dẫn Build 155); thay đổi Batch áp dụng cho các nút thủ công mới.
- Kết quả Batch mới: metadata tiền công/COD từng đơn; tính tổng chỉ trên SUCCESS hoặc CONFIRMED_PICKED. Nếu có thành viên thành công thiếu thông tin thì tổng hiển thị Chưa xác định. Từng kết quả được đối chiếu bằng engine hiện có; không dùng chế độ suy đoán thành công đồng loạt cho luồng mới. Luồng cũ không có metadata thành viên thì hiển thị tổng tiền yêu cầu riêng và tổng thành công/COD chưa xác định. Không đổi icon và cơ chế nén dòng thông báo. Metadata tiền/COD bổ sung chưa được xác minh phục hồi qua khởi động lại.
- Hiệu năng: không thêm hook Frida, timer làm mới hoặc endpoint; dùng index ID/COD và reservation theo snapshot; giữ cache hướng, cơ chế bỏ snapshot không đổi, coalescing nhiệt và tái sử dụng thẻ. Không thay đổi thuật toán hoặc hành động PICK của Smart Cluster V2; các chỉnh sửa card chung có kiểm tra mode trước khi bật checkbox Single.

### Giới hạn có chủ ý

1. Partial Assignment: có chọn subset và tổng lựa chọn nhưng nút gửi bị khóa; agent cũng từ chối tập ID thiếu/thừa/trùng. Chưa được xác minh quyền tách chùm.
2. Nhận riêng một thành viên Server và trộn thành viên của các chùm: chỉ hiển thị thông tin, không gửi; không loại bỏ ràng buộc toàn vẹn.
3. Batch độc lập và Assignment một/toàn bộ: đã triển khai và chạy test mock với engine hiện có; chưa xác nhận backend nhận thật.
4. Không có iOS SDK/Xcode hoặc thiết bị iPhone 7 Plus trong môi trường kiểm thử. Native UI chỉ kiểm tra source, không có kết luận về layout runtime, IPA, crash, CPU/RAM/nhiệt thực tế.
5. Không push GitHub, không gọi backend thật. Workflow đã cập nhật và kiểm tra tĩnh, chưa chạy macOS runner.

## Build 156 – Shipping Fee Update
- Hiển thị shipping_fee riêng từng delivery_order (0 là giá trị hợp lệ; thiếu trường hiển thị Chưa xác định). Không thay thế totalPrice hoặc phân bổ tiền công chùm.
- Assignment: sắp xếp thẻ và nội dung thông báo theo distanceMeters tăng dần, thiếu khoảng cách xếp cuối; giữ thứ tự ID quyết định và gửi Batch cũ. Tổng lựa chọn là tổng shipping_fee riêng và COD; tổng tiền công chùm vẫn hiển thị riêng.
- Single: shipping fee riêng là giá chính trên thẻ; tiền công xác nhận hiển thị riêng. Footer tổng shipping fee và COD. Giữ nguyên bộ lọc và tiêu chí sắp xếp giá theo tiền công hiện có.
- Giữ cơ chế Batch cho nút Single/Assignment một hoặc nhiều đơn hợp lệ; không sửa engine, API, ràng buộc chùm hoặc thuật toán Smart Cluster V2.
- 177/177 kiểm thử Node.js đạt (175 hồi quy + 2 mới); kiểm tra cú pháp JS, bundle byte-identical. Không biên dịch Xcode, không chạy iOS/backend thật. Partial Assignment và nhận riêng đơn thuộc chùm chưa xác minh vẫn khóa.

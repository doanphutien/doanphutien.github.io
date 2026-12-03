# Hướng dẫn đưa web lên mạng và tự đăng dự án

Địa chỉ web sau khi xong: **https://doanphutien.github.io**
Trang quản trị: **https://doanphutien.github.io/admin/**

## Phần 1. Làm một lần: đưa web lên GitHub Pages

1. Vào https://github.com/signup tạo tài khoản. **Tên người dùng (username) phải là `doanphutien`** để có địa chỉ `doanphutien.github.io`.
2. Đăng nhập, bấm dấu **+** góc phải trên → **New repository**.
   - Repository name: `doanphutien.github.io` (đúng từng chữ, viết thường).
   - Chọn **Public**. Bấm **Create repository**.
3. Trong kho vừa tạo, bấm **uploading an existing file**. Mở thư mục `G:\web porfolio` trên máy, chọn **toàn bộ file và thư mục bên trong** (`index.html`, `favicon.svg`, `.nojekyll`, thư mục `admin`, `content`, `uploads`) rồi kéo thả vào trang GitHub.
   - Nếu GitHub không nhận thư mục rỗng `uploads`, bạn bỏ qua. Khi đăng ảnh đầu tiên, thư mục sẽ tự được tạo.
4. Kéo xuống cuối, bấm **Commit changes**.
5. Vào **Settings → Pages**. Ở mục *Build and deployment*, chọn **Source: Deploy from a branch**, **Branch: main**, thư mục **/ (root)**, bấm **Save**.
6. Đợi 1–2 phút rồi mở https://doanphutien.github.io. Web đã chạy.

## Phần 2. Làm một lần: tạo mã truy cập cho trang quản trị

Mã này (token) cho phép trang quản trị lưu dự án vào kho của bạn.

1. Mở https://github.com/settings/personal-access-tokens/new
2. **Token name:** `quan-tri-web`. **Expiration:** chọn thời hạn dài nhất.
3. **Repository access:** chọn *Only select repositories*, rồi chọn `doanphutien.github.io`.
4. **Permissions → Repository permissions → Contents:** chọn **Read and write**.
5. Bấm **Generate token**. Sao chép mã bắt đầu bằng `github_pat_` (chỉ hiện một lần, hãy lưu lại ở nơi an toàn).

## Phần 3. Đăng dự án

1. Mở https://doanphutien.github.io/admin/ , dán token, bấm **Đăng nhập**.
2. Mục **Dự án → Thêm dự án**: nhập tên, thông tin, mô tả, chọn ảnh bìa, ảnh mô hình trắng (nếu có), thư viện ảnh → **Xong**.
3. Mục **Trang chủ / Hồ sơ & CV / Liên hệ / Chia sẻ link**: sửa thông tin cá nhân, tải ảnh đại diện, CV PDF, ảnh hiện khi gửi link.
4. Bấm **Đăng lên web** (góc phải trên). Sau 1–2 phút web tự cập nhật.

Ảnh được tự nén sang WebP và thu nhỏ cạnh dài tối đa 2400px, nên cứ chọn ảnh gốc chất lượng cao.

## Lưu ý

- Token chỉ có quyền với đúng kho này. Dùng máy lạ thì nhớ bấm **Đăng xuất**. Nếu nghi lộ token, vào GitHub xóa token và tạo mã mới.
- Gửi link cho từng dự án: bấm **Chép link** ở danh sách dự án. Link có dạng `doanphutien.github.io/du-an/ten-du-an/`. Link cũ dạng `#du-an-...` vẫn mở được.
- Zalo, Facebook lưu bản xem trước link một thời gian. Vừa đổi ảnh chia sẻ mà chưa thấy mới, thêm `?v=2` vào cuối link.
- Sau này muốn dùng tên miền riêng (vd. `doanphutien.com`): mua tên miền, vào **Settings → Pages → Custom domain** và làm theo hướng dẫn của GitHub. Web giữ nguyên.

## Cập nhật bản nâng cấp (11/2026)

- Mỗi lần bấm **Đăng lên web**, trang quản trị tự tạo: ảnh thu nhỏ (web tải nhanh), trang riêng cho từng dự án, `sitemap.xml`, `robots.txt` để Google tìm thấy web.
- Dự án có thêm các mục không bắt buộc: **Mặt bằng & bản vẽ**, **Vật liệu**, **Ảnh thực tế**.
- Hồ sơ có thêm **Triết lý thiết kế** và **Lĩnh vực chuyên môn**.
- **Form liên hệ** gửi qua dịch vụ miễn phí FormSubmit: lần đầu hãy tự gửi thử một lời nhắn ở trang Liên hệ, rồi bấm **Activate Form** trong email xác nhận gửi về hộp thư.
- Để Google lập chỉ mục nhanh hơn: vào https://search.google.com/search-console , thêm `https://doanphutien.github.io/`, xác minh, rồi gửi sitemap `sitemap.xml`.

## Cập nhật 12/2026

- **Danh mục**: menu *Danh mục* trong trang quản trị cho phép tạo mục (Kiến trúc, Nội thất, Sân vườn…) và chia thể loại (Nhà phố, Villa, Nhà mái Nhật, Hiện đại, Tân cổ điển…). Web lọc dự án theo mục rồi theo thể loại.
- **Kéo thả**: kéo ảnh từ máy tính thả thẳng vào ô ảnh hoặc thư viện ảnh; giữ biểu tượng ⠿ để sắp xếp dự án, chuyển dự án sang mục khác, sắp xếp ảnh và sắp xếp mục.
- **Logo bản quyền tự cập nhật**: cần một kho GitHub riêng tư tên `anh-goc` để cất ảnh gốc (chưa gắn logo), và token phải được cấp quyền cho cả kho này (xem hướng dẫn trong mục *Logo bản quyền* của trang quản trị). Khi đổi logo hoặc cài đặt logo, bấm *Đăng lên web* là mọi ảnh được in lại logo mới.
- Ảnh đã in logo trước khi có kho ảnh gốc không đổi được logo; muốn đổi, hãy xóa và tải lại ảnh gốc của các ảnh đó.

# Hình ảnh Trường Long

Các vị trí hình ảnh trong landing page hiện dùng minh họa vector tự tạo, không mô tả nhà xưởng hay sản phẩm đã bàn giao của Trường Long. Khi có ảnh được công ty xác nhận, có thể thay minh họa trong `src/components/sections/hero-section.tsx` bằng ảnh thực tế.

Hero, thẻ sản phẩm và carousel hiện dùng ảnh mẫu từ Pexels để minh họa gia công kim loại, cột viễn thông, cột đèn, hạ tầng giao thông, nắp cống, song chắn rác và vỏ tủ. Đây không phải ảnh của Trường Long; giao diện có nhãn tham khảo và đường dẫn nguồn cho từng ảnh.

Pexels cho phép dùng ảnh miễn phí cho mục đích thương mại và không bắt buộc ghi công theo [giấy phép Pexels](https://www.pexels.com/license/). Nguồn ảnh, tác giả và trang ảnh được khai báo cùng từng sản phẩm hoặc mục `projectSlides` trong `src/data/company.ts`; ảnh hero có liên kết nguồn trong `src/components/sections/hero-section.tsx`.

Khi có ảnh do công ty cung cấp hoặc xác nhận, hãy thay các ảnh mẫu và cập nhật nội dung trong `projectSlides`. Nếu chưa có ảnh thật, giữ nhãn ảnh tham khảo để tránh gây hiểu nhầm rằng đây là ảnh dự án đã thực hiện.

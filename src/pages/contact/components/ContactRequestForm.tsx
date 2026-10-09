import { productCategories } from '@/core/constants/company'

export function ContactRequestForm() {
  return (
    <form className="contact-request-form" onSubmit={(event) => event.preventDefault()}>
      <div className="contact-form-notice" role="note">
        Biểu mẫu đang chờ kết nối tiếp nhận yêu cầu. Thông tin nhập ở đây hiện chưa được gửi đi.
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-name">Tên người liên hệ <span aria-hidden="true">*</span><span className="contact-field-requirement">Bắt buộc</span></label>
        <input id="contact-name" name="name" type="text" autoComplete="name" required />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-company">Công ty <span className="contact-field-requirement">Tùy chọn</span></label>
        <input id="contact-company" name="company" type="text" autoComplete="organization" />
      </div>

      <fieldset className="contact-form-field contact-method-fieldset" aria-describedby="contact-method-help">
        <legend>Email hoặc số điện thoại <span aria-hidden="true">*</span></legend>
        <p id="contact-method-help">Cung cấp ít nhất một cách để Trường Long phản hồi yêu cầu.</p>
        <div className="contact-method-fields">
          <div>
            <label htmlFor="contact-email">Email <span className="contact-field-requirement">Tùy chọn</span></label>
            <input id="contact-email" name="email" type="email" autoComplete="email" />
          </div>
          <div>
            <label htmlFor="contact-phone">Số điện thoại <span className="contact-field-requirement">Tùy chọn</span></label>
            <input id="contact-phone" name="phone" type="tel" autoComplete="tel" />
          </div>
        </div>
      </fieldset>

      <div className="contact-form-field">
        <label htmlFor="contact-product-group">Nhóm sản phẩm <span className="contact-field-requirement">Tùy chọn</span></label>
        <select id="contact-product-group" name="productGroup" defaultValue="">
          <option value="" disabled>Chọn nhóm sản phẩm (không bắt buộc)</option>
          {productCategories.map((category) => <option key={category.id} value={category.id}>{category.title}</option>)}
          <option value="custom-fabrication">Gia công theo yêu cầu</option>
          <option value="unspecified">Chưa xác định</option>
        </select>
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-quantity">Số lượng dự kiến <span className="contact-field-requirement">Tùy chọn</span></label>
        <input id="contact-quantity" name="quantity" type="text" inputMode="numeric" />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-schedule">Thời điểm dự kiến <span className="contact-field-requirement">Tùy chọn</span></label>
        <input id="contact-schedule" name="schedule" type="text" />
      </div>

      <div className="contact-form-field">
        <label htmlFor="contact-requirements">Mô tả yêu cầu kỹ thuật <span aria-hidden="true">*</span><span className="contact-field-requirement">Bắt buộc</span></label>
        <textarea id="contact-requirements" name="requirements" rows={5} required />
      </div>

      <div className="contact-form-field contact-attachment-field">
        <label htmlFor="contact-drawing">Bản vẽ hoặc tài liệu tham khảo <span className="contact-field-requirement">Tùy chọn</span></label>
        <input id="contact-drawing" name="drawing" type="file" disabled aria-describedby="contact-drawing-help" />
        <p id="contact-drawing-help">Đính kèm sẽ khả dụng sau khi form được kết nối.</p>
      </div>

      <button className="button button-primary contact-submit-button" type="submit" disabled aria-disabled="true">
        Gửi yêu cầu
      </button>
    </form>
  )
}

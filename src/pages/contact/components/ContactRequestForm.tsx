import { productCategories } from '@/core/constants/company'
import { Button } from '@/core/components/atoms/Button'
import { Form } from '@heroui/react/form'
import { Input } from '@heroui/react/input'
import { Label } from '@heroui/react/label'
import { ListBox } from '@heroui/react/list-box'
import { Select } from '@heroui/react/select'
import { TextArea } from '@heroui/react/textarea'
import { ChevronDown } from 'lucide-react'

export function ContactRequestForm() {
  return (
    <Form className="contact-request-form" onSubmit={(event) => event.preventDefault()}>
      <div className="contact-form-notice" role="note">
        Biểu mẫu đang chờ kết nối tiếp nhận yêu cầu. Thông tin nhập ở đây hiện chưa được gửi đi.
      </div>

      <div className="contact-form-field">
        <Label htmlFor="contact-name">Tên người liên hệ <span aria-hidden="true">*</span><span className="contact-field-requirement">Bắt buộc</span></Label>
        <Input id="contact-name" name="name" type="text" autoComplete="name" required />
      </div>

      <div className="contact-form-field">
        <Label htmlFor="contact-company">Công ty <span className="contact-field-requirement">Tùy chọn</span></Label>
        <Input id="contact-company" name="company" type="text" autoComplete="organization" />
      </div>

      <fieldset className="contact-form-field contact-method-fieldset" aria-describedby="contact-method-help">
        <legend>Email hoặc số điện thoại <span aria-hidden="true">*</span></legend>
        <p id="contact-method-help">Cung cấp ít nhất một cách để Trường Long phản hồi yêu cầu.</p>
        <div className="contact-method-fields">
          <div>
            <Label htmlFor="contact-email">Email <span className="contact-field-requirement">Tùy chọn</span></Label>
            <Input id="contact-email" name="email" type="email" autoComplete="email" />
          </div>
          <div>
            <Label htmlFor="contact-phone">Số điện thoại <span className="contact-field-requirement">Tùy chọn</span></Label>
            <Input id="contact-phone" name="phone" type="tel" autoComplete="tel" />
          </div>
        </div>
      </fieldset>

      <div className="contact-form-field">
        <Select name="productGroup" defaultSelectedKey={null} aria-label="Nhóm sản phẩm">
          <Label>Nhóm sản phẩm <span className="contact-field-requirement">Tùy chọn</span></Label>
          <Select.Trigger>
            <Select.Value>{({ isPlaceholder, selectedText }) => isPlaceholder ? 'Chọn nhóm sản phẩm (không bắt buộc)' : selectedText}</Select.Value>
            <Select.Indicator><ChevronDown size={16} aria-hidden="true" /></Select.Indicator>
          </Select.Trigger>
          <Select.Popover>
            <ListBox>
              {productCategories.map((category) => <ListBox.Item key={category.id} id={category.id} textValue={category.title}>{category.title}<ListBox.ItemIndicator /></ListBox.Item>)}
              <ListBox.Item id="custom-fabrication" textValue="Gia công theo yêu cầu">Gia công theo yêu cầu<ListBox.ItemIndicator /></ListBox.Item>
              <ListBox.Item id="unspecified" textValue="Chưa xác định">Chưa xác định<ListBox.ItemIndicator /></ListBox.Item>
            </ListBox>
          </Select.Popover>
        </Select>
      </div>

      <div className="contact-form-field">
        <Label htmlFor="contact-quantity">Số lượng dự kiến <span className="contact-field-requirement">Tùy chọn</span></Label>
        <Input id="contact-quantity" name="quantity" type="text" inputMode="numeric" />
      </div>

      <div className="contact-form-field">
        <Label htmlFor="contact-schedule">Thời điểm dự kiến <span className="contact-field-requirement">Tùy chọn</span></Label>
        <Input id="contact-schedule" name="schedule" type="text" />
      </div>

      <div className="contact-form-field">
        <Label htmlFor="contact-requirements">Mô tả yêu cầu kỹ thuật <span aria-hidden="true">*</span><span className="contact-field-requirement">Bắt buộc</span></Label>
        <TextArea id="contact-requirements" name="requirements" rows={5} required />
      </div>

      <div className="contact-form-field contact-attachment-field">
        <Label htmlFor="contact-drawing">Bản vẽ hoặc tài liệu tham khảo <span className="contact-field-requirement">Tùy chọn</span></Label>
        <Input id="contact-drawing" name="drawing" type="file" disabled aria-describedby="contact-drawing-help" />
        <p id="contact-drawing-help">Đính kèm sẽ khả dụng sau khi form được kết nối.</p>
      </div>

      <Button className="contact-submit-button" type="submit" isDisabled>
        Gửi yêu cầu
      </Button>
    </Form>
  )
}

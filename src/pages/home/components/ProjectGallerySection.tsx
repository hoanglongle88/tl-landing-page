import { useState, startTransition, ViewTransition, addTransitionType } from 'react'
import { ArrowLeft, ArrowRight, Image as ImageIcon } from 'lucide-react'
import { Button } from '@/core/components/atoms/Button'
import { SectionHeading } from '@/core/components/molecules/SectionHeading'
import { projectSlides } from '@/core/constants/company'
import { ProductImage } from '@/core/components/molecules/ProductImage'
import { Anchor } from '@/core/components/atoms/Link'

type Direction = 'next' | 'previous'

export function ProjectGallerySection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const count = projectSlides.length
  const activeSlide = projectSlides[activeIndex]

  function goToSlide(nextIndex: number, direction: Direction) {
    if (count < 2 || nextIndex === activeIndex) return

    startTransition(() => {
      addTransitionType(direction)
      setActiveIndex(nextIndex)
    })
  }

  function moveSlide(direction: Direction) {
    if (count < 2) return

    const nextIndex = direction === 'next'
      ? (activeIndex + 1) % count
      : (activeIndex - 1 + count) % count

    goToSlide(nextIndex, direction)
  }

  return (
    <ViewTransition default="none">
      <section className="section project-gallery-section" aria-labelledby="project-gallery-title">
        <div className="container-shell">
          <div className="section-topline">
            <SectionHeading
              id="project-gallery-title"
              eyebrow="HÌNH ẢNH THAM KHẢO"
              title="Sản phẩm và gia công cơ khí"
              description="Ảnh mẫu sưu tầm từ Pexels để minh họa nhóm sản phẩm và công việc liên quan. Đây không phải ảnh dự án hoặc sản phẩm của Trường Long."
            />
            {count > 1 ? (
              <div className="gallery-controls" aria-label="Điều khiển ảnh sản phẩm">
                <Button variant="secondary" size="small" aria-label="Ảnh trước" onPress={() => moveSlide('previous')}>
                  <ArrowLeft size={16} aria-hidden="true" />
                </Button>
                <span className="gallery-count" aria-live="polite" aria-atomic="true">
                  {String(activeIndex + 1).padStart(2, '0')} <i>/</i> {String(count).padStart(2, '0')}
                </span>
                <Button variant="secondary" size="small" aria-label="Ảnh tiếp theo" onPress={() => moveSlide('next')}>
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </div>
            ) : null}
          </div>

          {activeSlide ? (
            <div className="project-carousel">
              <div className="project-stage">
                <ViewTransition
                  key={activeSlide.id}
                  default="none"
                  enter={{ next: 'gallery-enter-next', previous: 'gallery-enter-previous', default: 'none' }}
                  exit={{ next: 'gallery-exit-next', previous: 'gallery-exit-previous', default: 'none' }}
                >
                  <figure className="project-slide">
                    <ProductImage src={activeSlide.image} alt={activeSlide.alt} />
                    <figcaption>
                    <span className="project-slide-category">{activeSlide.category}</span>
                    <h3>{activeSlide.title}</h3>
                    <p>{activeSlide.description}</p>
                    <Anchor className="project-photo-credit" href={activeSlide.photoSource} target="_blank" rel="noreferrer">
                      Ảnh: {activeSlide.photoCredit}
                    </Anchor>
                    </figcaption>
                  </figure>
                </ViewTransition>
              </div>
              {count > 1 ? (
                <div className="gallery-pagination" aria-label="Chọn ảnh sản phẩm">
                  {projectSlides.map((slide, index) => (
                    <Button
                      key={slide.id}
                      type="button"
                      variant="quiet"
                      size="small"
                      className="gallery-dot"
                      aria-label={`Hiển thị ảnh ${index + 1}: ${slide.title}`}
                      aria-current={index === activeIndex ? 'true' : undefined}
                      onPress={() => goToSlide(index, index > activeIndex ? 'next' : 'previous')}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          ) : (
            <div className="project-empty-state" role="status">
              <div className="project-empty-art" aria-hidden="true">
                <div className="empty-art-frame empty-art-frame-back" />
                <div className="empty-art-frame empty-art-frame-front">
                  <ImageIcon size={42} strokeWidth={1.15} />
                  <span>ẢNH SẢN PHẨM</span>
                </div>
                <span className="empty-art-cross empty-art-cross-one" />
                <span className="empty-art-cross empty-art-cross-two" />
              </div>
              <div className="project-empty-copy">
                <span className="project-slide-category">THƯ VIỆN HÌNH ẢNH</span>
                <h3>Hình ảnh sản phẩm đang được cập nhật</h3>
                <p>Khi công ty bổ sung ảnh sản phẩm hoặc công trình thực tế, chúng sẽ được hiển thị tại đây.</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </ViewTransition>
  )
}

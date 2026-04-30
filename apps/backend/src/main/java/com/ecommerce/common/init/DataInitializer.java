package com.ecommerce.common.init;

import com.ecommerce.modules.product.entity.Brand;
import com.ecommerce.modules.product.entity.Category;
import com.ecommerce.modules.product.repository.BrandRepository;
import com.ecommerce.modules.product.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final BrandRepository brandRepository;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        seedCategories();
        seedBrands();
    }

    private void seedCategories() {
        if (categoryRepository.count() > 0) {
            // Update existing categories with images
            List<Category> categories = categoryRepository.findAll();
            for (Category cat : categories) {
                if (cat.getImageUrl() == null || cat.getImageUrl().isEmpty()) {
                    switch (cat.getName().toLowerCase()) {
                        case "điện thoại":
                            cat.setImageUrl("https://cdn.tgdd.vn/Category/42/1-Dien-thoai-128x128.png");
                            break;
                        case "laptop":
                            cat.setImageUrl("https://cdn.tgdd.vn/Category/44/1-Laptop-128x128.png");
                            break;
                        case "máy tính bảng":
                        case "tablet":
                            cat.setImageUrl("https://cdn.tgdd.vn/Category/522/1-May-tinh-bang-128x128.png");
                            break;
                        case "phụ kiện":
                            cat.setImageUrl("https://cdn.tgdd.vn/Category/54/1-Phu-kien-128x128.png");
                            break;
                        default:
                            cat.setImageUrl("https://cdn.tgdd.vn/Category/2162/1-Dong-ho-thong-minh-128x128.png");
                    }
                    cat.setStatus("active");
                    categoryRepository.save(cat);
                }
            }
            return;
        }

        // Initial seeding if empty
        categoryRepository.save(Category.builder()
                .name("Điện thoại")
                .slug("dien-thoai")
                .imageUrl("https://cdn.tgdd.vn/Category/42/1-Dien-thoai-128x128.png")
                .status("active")
                .build());
        
        categoryRepository.save(Category.builder()
                .name("Laptop")
                .slug("laptop")
                .imageUrl("https://cdn.tgdd.vn/Category/44/1-Laptop-128x128.png")
                .status("active")
                .build());
    }

    private void seedBrands() {
        List<Brand> brands = brandRepository.findAll();
        for (Brand brand : brands) {
            if (brand.getLogoUrl() == null || brand.getLogoUrl().isEmpty()) {
                switch (brand.getName().toLowerCase()) {
                    case "apple":
                        brand.setLogoUrl("https://cdn.tgdd.vn/Brand/1/Apple42-b_16.jpg");
                        break;
                    case "samsung":
                        brand.setLogoUrl("https://cdn.tgdd.vn/Brand/1/samsungnew-220x48-1.png");
                        break;
                    case "xiaomi":
                        brand.setLogoUrl("https://cdn.tgdd.vn/Brand/1/logo-xiaomi-220x48-5.png");
                        break;
                    case "oppo":
                        brand.setLogoUrl("https://cdn.tgdd.vn/Brand/1/OPPO42-b_5.jpg");
                        break;
                    case "logitech":
                        brand.setLogoUrl("https://cdn.tgdd.vn/Brand/1/Logitech44-b_42.jpg");
                        break;
                    default:
                        brand.setLogoUrl("https://cdn.tgdd.vn/Brand/1/v-smart-200x60.png");
                }
                brand.setStatus("active");
                brandRepository.save(brand);
            }
        }
    }
}

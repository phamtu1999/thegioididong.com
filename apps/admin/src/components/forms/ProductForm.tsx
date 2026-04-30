"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { Upload, X, Info, Cpu, Plus, Trash2, Loader2, Image as ImageIcon } from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { useBrands } from "@/hooks/useBrands";
import { uploadFile } from "@/lib/upload";
import { useRef } from "react";

interface ProductFormProps {
  initialData?: {
    id?: string;
    name: string;
    sku: string;
    categoryId: string;
    brandId: string;
    description: string;
    price: number;
    comparePrice?: number;
    stock: number;
    status: string;
    images?: string[];
    slug?: string;
    specifications?: { key: string; value: string }[];
  };
  onSubmit: (data: any) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function ProductForm({ initialData, onSubmit, onCancel, isLoading }: ProductFormProps) {
  const { categories, isLoading: isLoadingCats } = useCategories();
  const { brands, isLoading: isLoadingBrands } = useBrands();

  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    sku: initialData?.sku || "",
    categoryId: initialData?.categoryId || "",
    brandId: initialData?.brandId || "",
    description: initialData?.description || "",
    price: initialData?.price || 0,
    comparePrice: initialData?.comparePrice || 0,
    stock: initialData?.stock || 0,
    status: initialData?.status || "active",
    slug: initialData?.slug || "",
    thumbnailUrl: initialData?.images?.[0] || "",
    images: initialData?.images || [],
  });

  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [specifications, setSpecifications] = useState<{ key: string; value: string }[]>(
    initialData?.specifications || [{ key: "", value: "" }]
  );

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    
    if (name === "name") {
      const slug = value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .trim();
      setFormData((prev) => ({ ...prev, name: value, slug }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Tên sản phẩm là bắt buộc";
    if (!formData.sku.trim()) newErrors.sku = "SKU là bắt buộc";
    if (!formData.categoryId) newErrors.categoryId = "Danh mục là bắt buộc";
    if (!formData.brandId) newErrors.brandId = "Thương hiệu là bắt buộc";
    if (formData.price <= 0) newErrors.price = "Giá phải lớn hơn 0";
    if (formData.stock < 0) newErrors.stock = "Tồn kho không được âm";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Transform specifications from [{key, value}] to {key: value}
      const specsMap = specifications.reduce((acc, spec) => {
        if (spec.key.trim() && spec.value.trim()) {
          acc[spec.key.trim()] = spec.value.trim();
        }
        return acc;
      }, {} as Record<string, string>);

      // Map to backend structure
      const submitData = {
        name: formData.name,
        skuBase: formData.sku,
        categoryId: formData.categoryId,
        brandId: formData.brandId,
        description: formData.description,
        basePrice: formData.price,
        status: formData.status,
        thumbnailUrl: formData.thumbnailUrl,
        images: formData.images,
        specifications: specsMap,
        slug: formData.slug,
        skus: [
          {
            skuCode: formData.sku,
            priceOverride: formData.price,
            stockTotal: formData.stock,
            attributeValues: {}
          }
        ]
      };

      onSubmit(submitData);
    }
  };

  const addSpecification = () => {
    setSpecifications([...specifications, { key: "", value: "" }]);
  };

  const removeSpecification = (index: number) => {
    if (specifications.length > 1) {
      setSpecifications(specifications.filter((_, i) => i !== index));
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const url = await uploadFile(file, "products");
      if (url) {
        setFormData(prev => ({
          ...prev,
          thumbnailUrl: url,
          images: [...prev.images, url]
        }));
      }
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = (url: string) => {
    setFormData(prev => ({
      ...prev,
      thumbnailUrl: prev.thumbnailUrl === url ? (prev.images.length > 1 ? prev.images.find(img => img !== url) || "" : "") : prev.thumbnailUrl,
      images: prev.images.filter(img => img !== url)
    }));
  };

  const updateSpecification = (index: number, field: "key" | "value", value: string) => {
    const updated = [...specifications];
    updated[index][field] = value;
    setSpecifications(updated);
  };

  const tabs = [
    { id: "basic", label: "Thông tin cơ bản", icon: <Info className="h-4 w-4" /> },
    { id: "specs", label: "Thông số kỹ thuật", icon: <Cpu className="h-4 w-4" /> },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Tabs tabs={tabs} defaultTab="basic">
        {(activeTab) => (
          <>
            {/* Tab 1: Thông tin cơ bản */}
            {activeTab === "basic" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tên sản phẩm */}
                <div className="md:col-span-2">
                  <Input
                    label="Tên sản phẩm"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                    required
                    placeholder="VD: iPhone 15 Pro Max"
                  />
                </div>

                {/* SKU */}
                <Input
                  label="SKU"
                  name="sku"
                  value={formData.sku}
                  onChange={handleChange}
                  error={errors.sku}
                  required
                  placeholder="VD: IP15PM-TIT-256"
                />
                
                {/* Slug */}
                <Input
                  label="Slug (URL)"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  required
                  placeholder="VD: iphone-15-pro-max"
                />

                {/* Danh mục */}
                <Select
                  label="Danh mục"
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleChange}
                  error={errors.categoryId}
                  required
                  disabled={isLoadingCats}
                >
                  <option value="">-- {isLoadingCats ? "Đang tải..." : "Chọn danh mục"} --</option>
                  {categories.map((cat: any) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </Select>

                {/* Thương hiệu */}
                <Select
                  label="Thương hiệu"
                  name="brandId"
                  value={formData.brandId}
                  onChange={handleChange}
                  error={errors.brandId}
                  required
                  disabled={isLoadingBrands}
                >
                  <option value="">-- {isLoadingBrands ? "Đang tải..." : "Chọn thương hiệu"} --</option>
                  {brands.map((brand: any) => (
                    <option key={brand.id} value={brand.id}>
                      {brand.name}
                    </option>
                  ))}
                </Select>

                {/* Trạng thái */}
                <Select
                  label="Trạng thái"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="active">Hoạt động</option>
                  <option value="inactive">Ngừng bán</option>
                  <option value="draft">Nháp</option>
                </Select>

                {/* Giá bán */}
                <Input
                  label="Giá bán"
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleChange}
                  error={errors.price}
                  required
                  placeholder="0"
                />

                {/* Giá so sánh */}
                <Input
                  label="Giá so sánh (giá gốc)"
                  name="comparePrice"
                  type="number"
                  value={formData.comparePrice}
                  onChange={handleChange}
                  placeholder="0"
                />

                {/* Tồn kho */}
                <Input
                  label="Tồn kho"
                  name="stock"
                  type="number"
                  value={formData.stock}
                  onChange={handleChange}
                  error={errors.stock}
                  required
                  placeholder="0"
                />

                {/* Mô tả */}
                <div className="md:col-span-2">
                  <Textarea
                    label="Mô tả sản phẩm"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Nhập mô tả chi tiết về sản phẩm..."
                  />
                </div>

                {/* Upload ảnh */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hình ảnh sản phẩm
                  </label>
                  
                  {/* Image Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                    {formData.images.map((url, index) => (
                      <div key={index} className="relative group aspect-square rounded-xl overflow-hidden border border-gray-200 bg-gray-50">
                        <img src={url} alt={`Product ${index}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeImage(url)}
                          className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                        >
                          <X className="h-3 w-3" />
                        </button>
                        {formData.thumbnailUrl === url && (
                          <div className="absolute bottom-0 inset-x-0 bg-primary-600/90 text-white text-[10px] py-1 text-center font-bold">
                            Ảnh chính
                          </div>
                        )}
                      </div>
                    ))}
                    
                    {/* Upload Trigger */}
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      className="aspect-square rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-2 hover:border-primary-500 hover:bg-primary-50/50 transition-all group disabled:opacity-50"
                    >
                      {isUploading ? (
                        <Loader2 className="h-6 w-6 text-primary-600 animate-spin" />
                      ) : (
                        <>
                          <div className="p-2 bg-gray-100 rounded-full group-hover:bg-primary-100 transition-colors">
                            <Plus className="h-5 w-5 text-gray-500 group-hover:text-primary-600" />
                          </div>
                          <span className="text-xs font-medium text-gray-500 group-hover:text-primary-600">Thêm ảnh</span>
                        </>
                      )}
                    </button>
                  </div>
                  
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/*"
                  />
                  
                  <p className="text-xs text-gray-500">
                    Gợi ý: PNG, JPG, WEBP (tối đa 5MB). Ảnh đầu tiên sẽ được chọn làm ảnh chính.
                  </p>
                </div>
              </div>
            )}

            {/* Tab 2: Thông số kỹ thuật */}
            {activeTab === "specs" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">Thông số kỹ thuật</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      Thêm các thông số kỹ thuật của sản phẩm (VD: Màn hình, CPU, RAM, ...)
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addSpecification}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Thêm thông số
                  </Button>
                </div>

                <div className="space-y-3">
                  {specifications.map((spec, index) => (
                    <div key={index} className="flex gap-3 items-start">
                      <div className="flex-1">
                        <input
                          type="text"
                          value={spec.key}
                          onChange={(e) => updateSpecification(index, "key", e.target.value)}
                          placeholder="Tên thông số (VD: Màn hình)"
                          className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                      <div className="flex-1">
                        <input
                          type="text"
                          value={spec.value}
                          onChange={(e) => updateSpecification(index, "value", e.target.value)}
                          placeholder="Giá trị (VD: 6.7 inch, OLED)"
                          className="w-full px-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeSpecification(index)}
                        disabled={specifications.length === 1}
                        className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-danger-600 disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Xóa"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {specifications.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Cpu className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                    <p className="text-sm">Chưa có thông số kỹ thuật nào</p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addSpecification}
                      className="mt-3"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Thêm thông số đầu tiên
                    </Button>
                  </div>
                )}

                {/* Preview */}
                {specifications.some((s) => s.key && s.value) && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Xem trước</h4>
                    <div className="space-y-2">
                      {specifications
                        .filter((s) => s.key && s.value)
                        .map((spec, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0"
                          >
                            <span className="text-sm text-gray-600">{spec.key}:</span>
                            <span className="text-sm font-medium text-gray-900">{spec.value}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </Tabs>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Hủy
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Đang lưu..." : initialData?.id ? "Cập nhật" : "Thêm mới"}
        </Button>
      </div>
    </form>
  );
}

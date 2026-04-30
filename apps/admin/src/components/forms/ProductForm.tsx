"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { Upload, X, Info, Cpu, Plus, Trash2 } from "lucide-react";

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
    specifications?: { key: string; value: string }[];
  };
  onSubmit: (data: any) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function ProductForm({ initialData, onSubmit, onCancel, isLoading }: ProductFormProps) {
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
  });

  const [specifications, setSpecifications] = useState<{ key: string; value: string }[]>(
    initialData?.specifications || [{ key: "", value: "" }]
  );

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
      // Filter out empty specifications
      const validSpecs = specifications.filter(
        (spec) => spec.key.trim() && spec.value.trim()
      );
      onSubmit({ ...formData, specifications: validSpecs });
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

                {/* Danh mục */}
                <Select
                  label="Danh mục"
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleChange}
                  error={errors.categoryId}
                  required
                >
                  <option value="">-- Chọn danh mục --</option>
                  <option value="1">Điện thoại</option>
                  <option value="2">Laptop</option>
                  <option value="3">Tablet</option>
                  <option value="4">Phụ kiện</option>
                </Select>

                {/* Thương hiệu */}
                <Select
                  label="Thương hiệu"
                  name="brandId"
                  value={formData.brandId}
                  onChange={handleChange}
                  error={errors.brandId}
                  required
                >
                  <option value="">-- Chọn thương hiệu --</option>
                  <option value="1">Apple</option>
                  <option value="2">Samsung</option>
                  <option value="3">Xiaomi</option>
                  <option value="4">OPPO</option>
                  <option value="5">Vivo</option>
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
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-500 transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">
                      Kéo thả ảnh vào đây hoặc <span className="text-primary-600">chọn file</span>
                    </p>
                    <p className="text-xs text-gray-500 mt-1">PNG, JPG, WEBP (tối đa 5MB)</p>
                  </div>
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

"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Upload, X, ImageIcon } from "lucide-react";
import { uploadImage } from "@/lib/upload";

interface CategoryFormProps {
  initialData?: {
    id?: string;
    name: string;
    slug: string;
    description: string;
    parentId?: string;
    imageUrl?: string;
    order: number;
    status: string;
  };
  onSubmit: (data: any) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function CategoryForm({ initialData, onSubmit, onCancel, isLoading }: CategoryFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    slug: initialData?.slug || "",
    description: initialData?.description || "",
    parentId: initialData?.parentId || "",
    imageUrl: initialData?.imageUrl || "",
    order: initialData?.order || 1,
    status: initialData?.status || "active",
  });

  const [isUploading, setIsUploading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    
    // Auto-generate slug from name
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

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const url = await uploadImage(file, "categories");
      setFormData((prev) => ({ ...prev, imageUrl: url }));
    } catch (error) {
      setErrors((prev) => ({ ...prev, imageUrl: "Lỗi tải ảnh lên" }));
    } finally {
      setIsUploading(false);
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = "Tên danh mục là bắt buộc";
    if (!formData.slug.trim()) newErrors.slug = "Slug là bắt buộc";
    if (formData.order < 1) newErrors.order = "Thứ tự phải lớn hơn 0";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tên danh mục */}
        <div className="md:col-span-2">
          <Input
            label="Tên danh mục"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            required
            placeholder="VD: Điện thoại"
          />
        </div>

        {/* Slug */}
        <Input
          label="Slug (URL)"
          name="slug"
          value={formData.slug}
          onChange={handleChange}
          error={errors.slug}
          required
          placeholder="dien-thoai"
        />

        {/* Danh mục cha */}
        <Select
          label="Danh mục cha"
          name="parentId"
          value={formData.parentId}
          onChange={handleChange}
        >
          <option value="">-- Không có (danh mục gốc) --</option>
          <option value="1">Điện thoại</option>
          <option value="4">Laptop</option>
          <option value="6">Tablet</option>
          <option value="7">Phụ kiện</option>
        </Select>

        {/* Thứ tự */}
        <Input
          label="Thứ tự hiển thị"
          name="order"
          type="number"
          value={formData.order}
          onChange={handleChange}
          error={errors.order}
          required
          min="1"
        />

        {/* Trạng thái */}
        <Select
          label="Trạng thái"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="active">Hoạt động</option>
          <option value="inactive">Ngừng hoạt động</option>
        </Select>

        {/* Mô tả */}
        <div className="md:col-span-2">
          <Textarea
            label="Mô tả"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            placeholder="Nhập mô tả về danh mục..."
          />
        </div>

        {/* Upload Ảnh */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ảnh danh mục
          </label>
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden bg-gray-50">
              {formData.imageUrl ? (
                <div className="relative group w-full h-full">
                  <img src={formData.imageUrl} alt="Category" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, imageUrl: "" }))}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-5 w-5 text-white" />
                  </button>
                </div>
              ) : (
                <ImageIcon className="h-8 w-8 text-gray-400" />
              )}
            </div>
            <div className="flex-1">
              <input
                type="file"
                id="category-image"
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
              />
              <label
                htmlFor="category-image"
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer"
              >
                <Upload className="h-4 w-4 mr-2" />
                {isUploading ? "Đang tải..." : "Chọn ảnh"}
              </label>
              <p className="mt-1 text-xs text-gray-500">
                Khuyên dùng kích thước 128x128px, định dạng PNG hoặc JPG.
              </p>
            </div>
          </div>
          {errors.imageUrl && (
            <p className="mt-1 text-xs text-danger-600">{errors.imageUrl}</p>
          )}
        </div>
      </div>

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

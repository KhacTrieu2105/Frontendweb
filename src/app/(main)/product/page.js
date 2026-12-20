"use client";

import React, { useState, useEffect, useMemo } from "react";
import { ShoppingBag, Search, SlidersHorizontal, RotateCcw, ArrowRight } from "lucide-react";
import Link from "next/link";
import ProductService from "../../../../services/ProductService";
import CategoryService from "../../../../services/CategoryService";

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [prodRes, catRes] = await Promise.all([
          ProductService.getList(1, 100, ""),
          CategoryService.getList(),
        ]);

        const prodList = Array.isArray(prodRes?.data)
          ? prodRes.data
          : prodRes?.data?.data || [];
        const catList = Array.isArray(catRes?.data)
          ? catRes.data
          : catRes?.data?.data || [];

        if (prodRes?.status === true || prodList.length > 0) {
          setProducts(prodList.filter((p) => (p.qty ?? 0) > 0));
        } else {
          setError("Không lấy được danh sách sản phẩm");
        }
        setCategories(catList);
      } catch (err) {
        console.error(err);
        setError("Lỗi kết nối server");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== "all") {
      list = list.filter((p) => String(p.category_id) === String(selectedCategory));
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          (p.name || "").toLowerCase().includes(q) ||
          (p.description || "").toLowerCase().includes(q) ||
          (p.category?.name || "").toLowerCase().includes(q)
      );
    }

    if (sortBy === "priceAsc") {
      list.sort((a, b) => Number(a.price_buy || a.price || 0) - Number(b.price_buy || b.price || 0));
    } else if (sortBy === "priceDesc") {
      list.sort((a, b) => Number(b.price_buy || b.price || 0) - Number(a.price_buy || a.price || 0));
    } else if (sortBy === "nameAsc") {
      list.sort((a, b) => (a.name || "").localeCompare(b.name || "", "vi"));
    } else {
      list.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    }

    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const hasActiveFilter = selectedCategory !== "all" || searchQuery.trim() !== "" || sortBy !== "newest";

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("newest");
  };

  const resolveThumb = (product) => {
    if (product.thumbnail_url) return product.thumbnail_url;
    if (product.thumbnail) {
      return product.thumbnail.startsWith("http") || product.thumbnail.startsWith("/")
        ? product.thumbnail
        : `/image/${product.thumbnail}`;
    }
    return "/image/banner.jpg";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* HERO BANNER */}
      <section className="relative h-72 md:h-80 overflow-hidden">
        <img
          src="/image/banner.jpg"
          alt="Bag collection banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/30 flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <p className="text-rose-400 font-bold text-xs md:text-sm uppercase tracking-[0.25em] mb-3">
              BAGSTORE Collection 2026
            </p>
            <h1 className="text-3xl md:text-5xl font-black text-white mb-3 tracking-tight">
              Tất Cả Sản Phẩm
            </h1>
            <p className="text-gray-200 text-sm md:text-base max-w-xl">
              Khám phá bộ sưu tập túi xách, ví da và phụ kiện chọn lọc với thiết kế tinh tế, hiện đại.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER & SEARCH BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 md:p-6 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm theo tên túi, danh mục, mô tả..."
                className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500 outline-none transition"
              />
            </div>

            {/* Sort & Count */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold text-gray-500">
                Hiển thị <strong className="text-gray-900">{filteredProducts.length}</strong> sản phẩm
              </span>

              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
                <SlidersHorizontal size={15} className="text-gray-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-sm font-medium text-gray-700 outline-none cursor-pointer"
                >
                  <option value="newest">Mới nhất</option>
                  <option value="priceAsc">Giá: Thấp → Cao</option>
                  <option value="priceDesc">Giá: Cao → Thấp</option>
                  <option value="nameAsc">Tên: A → Z</option>
                </select>
              </div>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl transition"
                >
                  <RotateCcw size={14} /> Đặt lại
                </button>
              )}
            </div>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                selectedCategory === "all"
                  ? "bg-gray-900 text-white shadow"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Tất cả ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(String(cat.id))}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition ${
                  String(selectedCategory) === String(cat.id)
                    ? "bg-rose-600 text-white shadow"
                    : "bg-gray-100 text-gray-600 hover:bg-rose-50 hover:text-rose-600"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
                <div className="aspect-square bg-gray-200" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-5 bg-gray-200 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-20 bg-white rounded-2xl border border-red-100 shadow-sm">
            <p className="text-lg font-semibold text-red-600 mb-3">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-gray-900 text-white rounded-full text-sm font-bold hover:bg-rose-600 transition"
            >
              Thử lại
            </button>
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <ShoppingBag className="mx-auto h-12 w-12 text-gray-300 mb-4" />
            <p className="text-lg font-semibold text-gray-700 mb-1">Không tìm thấy sản phẩm phù hợp</p>
            <p className="text-sm text-gray-500 mb-5">Thử đổi từ khóa tìm kiếm hoặc chọn danh mục khác.</p>
            {hasActiveFilter && (
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 bg-rose-600 text-white rounded-full text-sm font-bold hover:bg-rose-700 transition"
              >
                Xem tất cả sản phẩm
              </button>
            )}
          </div>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="aspect-square relative overflow-hidden bg-gray-100">
                  <img
                    src={resolveThumb(product)}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    onError={(e) => {
                      e.currentTarget.src = "/image/banner.jpg";
                    }}
                  />
                  {product.category?.name && (
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm">
                      {product.category.name}
                    </span>
                  )}
                  <span className="absolute top-3 right-3 bg-black/65 backdrop-blur-sm text-white px-2.5 py-1 rounded-full text-[10px] font-semibold">
                    Còn {product.qty}
                  </span>
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-bold text-gray-900 text-base line-clamp-2 group-hover:text-rose-600 transition mb-1.5 min-h-[2.75rem]">
                    {product.name}
                  </h3>
                  {product.description && (
                    <p className="text-xs text-gray-500 line-clamp-2 mb-3">
                      {product.description}
                    </p>
                  )}
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
                    <p className="text-lg font-black text-rose-600">
                      {Number(product.price_buy || product.price || 0).toLocaleString("vi-VN")}₫
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-700 group-hover:text-rose-600 transition">
                      Chi tiết <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// Demo Mode Axios Adapter for frontend-only hosting (Vercel CV demo).
// Enabled ONLY when NEXT_PUBLIC_DEMO_MODE === 'true'.
// Uses the real handbag images bundled inside /public/image/.

const STORAGE_KEY = "bagstore_demo_state_v1";

const nowIso = () => new Date().toISOString();

const createSeedState = () => {
  const categories = [
    {
      id: 1,
      name: "Túi Xách Tay",
      slug: "tui-xach-tay",
      image: "anh-tui-xach-hermes.webp",
      description: "Túi xách tay sang trọng, phom dáng thanh lịch cho công sở và dự tiệc.",
      status: 1,
    },
    {
      id: 2,
      name: "Túi Đeo Chéo",
      slug: "tui-deo-cheo",
      image: "20103123048-tui-deo-cheo-dior-nu-khan-quan.jpg",
      description: "Túi đeo chéo gọn nhẹ, trẻ trung và dễ phối đồ hằng ngày.",
      status: 1,
    },
    {
      id: 3,
      name: "Ví & Clutch",
      slug: "vi-clutch",
      image: "vi-da-nu-zcvn15-thoi-trang.jpg",
      description: "Ví da cao cấp và clutch cầm tay tinh tế.",
      status: 1,
    },
    {
      id: 4,
      name: "Túi Tote & Du Lịch",
      slug: "balo",
      image: "tui-canvas-co-lon-chu-87788880-2.jpg",
      description: "Túi tote cỡ lớn và túi du lịch da bền bỉ, rộng rãi.",
      status: 1,
    },
  ];

  const products = [
    {
      id: 1,
      name: "Túi Xách Tay Hermes Classic",
      slug: "tui-xach-tay-hermes-classic",
      category_id: 1,
      category: categories[0],
      price_buy: 4850000,
      price: 4850000,
      qty: 12,
      thumbnail: "anh-tui-xach-hermes.webp",
      thumbnail_url: "/image/anh-tui-xach-hermes.webp",
      description: "Thiết kế phom cứng kinh điển, chất liệu da bò mềm mịn cùng khóa kim loại mạ vàng tinh xảo.",
      content: "Phù hợp đi làm, gặp gỡ đối tác và dự tiệc. Kích thước 28x21x12cm, kèm dây đeo chéo tháo rời.",
      status: 1,
      created_at: "2026-01-10T08:00:00Z",
    },
    {
      id: 2,
      name: "Túi Đeo Chéo Dior Khăn Quấn",
      slug: "tui-deo-cheo-dior-khan-quan",
      category_id: 2,
      category: categories[1],
      price_buy: 3290000,
      price: 3290000,
      qty: 18,
      thumbnail: "20103123048-tui-deo-cheo-dior-nu-khan-quan.jpg",
      thumbnail_url: "/image/20103123048-tui-deo-cheo-dior-nu-khan-quan.jpg",
      description: "Điểm nhấn khăn lụa quấn quai nữ tính, kích thước vừa vặn cho điện thoại và phụ kiện cần thiết.",
      content: "Chất liệu da cao cấp chống trầy xước, lót vải nhung sang trọng.",
      status: 1,
      created_at: "2026-01-09T08:00:00Z",
    },
    {
      id: 3,
      name: "Túi Xách Gucci Marmont Half Moon",
      slug: "tui-xach-gucci-marmont-half-moon",
      category_id: 2,
      category: categories[1],
      price_buy: 2790000,
      price: 2790000,
      qty: 9,
      thumbnail: "tui-xach-tay-nu-gucci-gg-marmont-half-moon-shaped-mini-bag-mau-xanh-green-642fa16f62032-07042023115159.webp",
      thumbnail_url: "/image/tui-xach-tay-nu-gucci-gg-marmont-half-moon-shaped-mini-bag-mau-xanh-green-642fa16f62032-07042023115159.webp",
      description: "Phom bán nguyệt thời thượng sắc xanh nổi bật, mang lại vẻ ngoài trẻ trung và cá tính.",
      content: "Quai xách phối dây xích ánh vàng, thích hợp dạo phố và sự kiện tối.",
      status: 1,
      created_at: "2026-01-08T08:00:00Z",
    },
    {
      id: 4,
      name: "Túi Xách Da Thật Zooler Premium",
      slug: "tui-xach-da-that-zooler-premium",
      category_id: 1,
      category: categories[0],
      price_buy: 2150000,
      price: 2150000,
      qty: 15,
      thumbnail: "Tui-xach-hang-hieu-zooler-da-that-cao-cap-13-2-1024x1024.png",
      thumbnail_url: "/image/Tui-xach-hang-hieu-zooler-da-that-cao-cap-13-2-1024x1024.png",
      description: "Da thật nguyên tấm dày dặn, đường may thủ công tỉ mỉ, giữ phom bền đẹp theo thời gian.",
      content: "Nhiều ngăn tiện lợi, đựng vừa sổ tay A5 và phụ kiện cá nhân.",
      status: 1,
      created_at: "2026-01-07T08:00:00Z",
    },
    {
      id: 5,
      name: "Túi Xách Nữ Longchamp Le Pliage Navy",
      slug: "tui-xach-nu-longchamp-navy",
      category_id: 1,
      category: categories[0],
      price_buy: 1650000,
      price: 1650000,
      qty: 24,
      thumbnail: "tui-xach-nu-longchamp-le-pliage-original-pouch-with-handle-mau-xanh-navy-65fd08a047df0-22032024112712.webp",
      thumbnail_url: "/image/tui-xach-nu-longchamp-le-pliage-original-pouch-with-handle-mau-xanh-navy-65fd08a047df0-22032024112712.webp",
      description: "Gọn nhẹ, thanh lịch với sắc xanh navy kinh điển, nắp gập da nâu đặc trưng.",
      content: "Phù hợp phong cách tối giản thanh lịch, dễ phối với trang phục công sở.",
      status: 1,
      created_at: "2026-01-06T08:00:00Z",
    },
    {
      id: 6,
      name: "Túi Xách Nam Da Thật Elly Homme",
      slug: "tui-xach-nam-elly-homme",
      category_id: 4,
      category: categories[3],
      price_buy: 2890000,
      price: 2890000,
      qty: 11,
      thumbnail: "tui-xach-nam-da-that-elly-homme-etm28-12.jpg",
      thumbnail_url: "/image/tui-xach-nam-da-that-elly-homme-etm28-12.jpg",
      description: "Thiết kế lịch lãm dành cho nam giới hiện đại, ngăn chống sốc vừa laptop 14 inch.",
      content: "Chất liệu da bò tự nhiên, dây đeo vai bản rộng êm ái.",
      status: 1,
      created_at: "2026-01-05T08:00:00Z",
    },
    {
      id: 7,
      name: "Ví Da Nữ Thời Trang ZCVN15",
      slug: "vi-da-nu-zcvn15",
      category_id: 3,
      category: categories[2],
      price_buy: 690000,
      price: 690000,
      qty: 30,
      thumbnail: "vi-da-nu-zcvn15-thoi-trang.jpg",
      thumbnail_url: "/image/vi-da-nu-zcvn15-thoi-trang.jpg",
      description: "Ví dài cầm tay da mềm, thiết kế nhiều ngăn thẻ và ngăn kéo khóa an toàn.",
      content: "Nhỏ gọn, thanh lịch, tặng kèm hộp quà cao cấp.",
      status: 1,
      created_at: "2026-01-04T08:00:00Z",
    },
    {
      id: 8,
      name: "Túi Canvas Tote Cỡ Lớn",
      slug: "tui-canvas-tote-co-lon",
      category_id: 4,
      category: categories[3],
      price_buy: 540000,
      price: 540000,
      qty: 35,
      thumbnail: "tui-canvas-co-lon-chu-87788880-2.jpg",
      thumbnail_url: "/image/tui-canvas-co-lon-chu-87788880-2.jpg",
      description: "Vải canvas dày dặn, không gian rộng rãi cho laptop, sách vở và đồ dùng du lịch ngắn ngày.",
      content: "Quai xách chắc chắn, đường may gia cố chịu lực tốt.",
      status: 1,
      created_at: "2026-01-03T08:00:00Z",
    },
    {
      id: 9,
      name: "Túi Xách Thời Trang Hanhun",
      slug: "tui-xach-thoi-trang-hanhun",
      category_id: 2,
      category: categories[1],
      price_buy: 1190000,
      price: 1190000,
      qty: 16,
      thumbnail: "tui-xach-thoi-trang-hanhun-471694.jpg",
      thumbnail_url: "/image/tui-xach-thoi-trang-hanhun-471694.jpg",
      description: "Kiểu dáng trẻ trung hiện đại, màu sắc trung tính dễ phối nhiều phong cách.",
      content: "Kích thước 24x16x8cm, có ngăn khóa kéo bên trong.",
      status: 1,
      created_at: "2026-01-02T08:00:00Z",
    },
    {
      id: 10,
      name: "Túi Xách Du Lịch Da Nam",
      slug: "tui-xach-du-lich-da-nam",
      category_id: 4,
      category: categories[3],
      price_buy: 3450000,
      price: 3450000,
      qty: 8,
      thumbnail: "tui-xach-du-lich-nam-1.jpg",
      thumbnail_url: "/image/tui-xach-du-lich-nam-1.jpg",
      description: "Túi trống du lịch cỡ lớn, phù hợp các chuyến công tác và nghỉ dưỡng 2–3 ngày.",
      content: "Da tổng hợp cao cấp chống thấm nhẹ, đáy có đinh kim loại bảo vệ.",
      status: 1,
      created_at: "2026-01-01T08:00:00Z",
    },
    {
      id: 11,
      name: "Ví Da Nam Cao Cấp Minimal",
      slug: "vi-da-nam-minimal",
      category_id: 3,
      category: categories[2],
      price_buy: 580000,
      price: 580000,
      qty: 40,
      thumbnail: "vi-nam-2.jpg",
      thumbnail_url: "/image/vi-nam-2.jpg",
      description: "Ví ngang da bò tối giản, siêu mỏng nhẹ, bền đẹp theo năm tháng.",
      content: "Gồm 2 ngăn tiền chính và 6 khe thẻ tiện dụng.",
      status: 1,
      created_at: "2025-12-28T08:00:00Z",
    },
    {
      id: 12,
      name: "Túi Xách Nữ Công Sở B012A",
      slug: "tui-xach-nu-b012a",
      category_id: 1,
      category: categories[0],
      price_buy: 1490000,
      price: 1490000,
      qty: 20,
      thumbnail: "tui-xach-nu-b012a.jpg",
      thumbnail_url: "/image/tui-xach-nu-b012a.jpg",
      description: "Thiết kế tối giản hiện đại, phù hợp cho nàng công sở yêu thích sự tinh gọn.",
      content: "Da mềm mại, chống bám bụi, dễ vệ sinh.",
      status: 1,
      created_at: "2025-12-25T08:00:00Z",
    },
  ];

  const promotions = [
    {
      id: 1,
      product_id: 1,
      product: products[0],
      name: "Giảm giá đặc biệt Túi Hermes Classic",
      original_price: 4850000,
      sale_price: 3880000,
      discount_percent: 20,
      image: "/image/anh-tui-xach-hermes.webp",
      status: 1,
    },
    {
      id: 2,
      product_id: 2,
      product: products[1],
      name: "Ưu đãi Túi Đeo Chéo Dior",
      original_price: 3290000,
      sale_price: 2490000,
      discount_percent: 24,
      image: "/image/20103123048-tui-deo-cheo-dior-nu-khan-quan.jpg",
      status: 1,
    },
    {
      id: 3,
      product_id: 4,
      product: products[3],
      name: "Hot Sale Zooler Premium",
      original_price: 2150000,
      sale_price: 1590000,
      discount_percent: 26,
      image: "/image/Tui-xach-hang-hieu-zooler-da-that-cao-cap-13-2-1024x1024.png",
      status: 1,
    },
    {
      id: 4,
      product_id: 7,
      product: products[6],
      name: "Deal Ví Da Nữ ZCVN15",
      original_price: 690000,
      sale_price: 490000,
      discount_percent: 29,
      image: "/image/vi-da-nu-zcvn15-thoi-trang.jpg",
      status: 1,
    },
  ];

  const posts = [
    {
      id: 1,
      slug: "xu-huong-tui-xach-2026",
      title: "Xu hướng túi xách thanh lịch nổi bật năm 2026",
      description: "Những phom dáng bán nguyệt, tối giản và bảng màu trung tính tiếp tục dẫn đầu tủ đồ thời trang.",
      content: "Năm 2026 chứng kiến sự lên ngôi của các mẫu túi da thật tối giản, đường nét sắc sảo và màu sắc bền vững như đen, nâu cognac, xanh navy. Sự kết hợp giữa công năng và thẩm mỹ giúp người dùng dễ dàng mang đi làm lẫn dạo phố.",
      image: "/image/banner.jpg",
      image_url: "/image/banner.jpg",
      topic_id: 1,
      created_at: "2026-01-12T08:00:00Z",
      status: 1,
    },
    {
      id: 2,
      slug: "cach-chon-tui-phu-hop-dang-nguoi",
      title: "Bí quyết chọn túi xách phù hợp với dáng người",
      description: "Gợi ý chọn kích thước và độ dài dây đeo để tôn dáng hiệu quả trong mọi dịp.",
      content: "Nếu bạn có vóc dáng nhỏ nhắn, hãy ưu tiên túi mini hoặc túi đeo chéo kích thước vừa phải. Với dáng người cao, túi tote cỡ lớn hoặc túi xách tay phom chữ nhật sẽ giúp tổng thể cân đối hơn.",
      image: "/image/mau-tui-xach-gucci.jpg",
      image_url: "/image/mau-tui-xach-gucci.jpg",
      topic_id: 1,
      created_at: "2026-01-08T10:30:00Z",
      status: 1,
    },
    {
      id: 3,
      slug: "bi-quyet-bao-quan-tui-da-ben-dep",
      title: "Cách bảo quản túi da thật luôn bền đẹp như mới",
      description: "5 thói quen đơn giản giúp hạn chế bong tróc, giữ phom dáng và độ bóng tự nhiên cho túi da.",
      content: "Tránh để túi dưới ánh nắng trực tiếp trong thời gian dài, nhét giấy mềm bên trong để giữ phom khi không sử dụng, và lau nhẹ bề mặt bằng khăn ẩm mềm sau mỗi lần đi mưa.",
      image: "/image/tui-xach-nu-zctxv07-thoi-trang.jpg",
      image_url: "/image/tui-xach-nu-zctxv07-thoi-trang.jpg",
      topic_id: 1,
      created_at: "2026-01-03T14:15:00Z",
      status: 1,
    },
  ];

  const users = [
    {
      id: 1,
      name: "Admin BAGSTORE",
      username: "admin",
      email: "admin@bagstore.vn",
      phone: "0901234567",
      address: "123 Lê Lợi, Quận 1, TP. HCM",
      roles: "admin",
      role: "admin",
      created_at: "2025-11-01T08:00:00Z",
    },
    {
      id: 2,
      name: "Khách Hàng Demo",
      username: "demo",
      email: "demo@bagstore.vn",
      phone: "0987654321",
      address: "456 Cầu Giấy, Hà Nội",
      roles: "customer",
      role: "customer",
      created_at: "2025-12-01T09:00:00Z",
    },
  ];

  const orders = [
    {
      id: 101,
      user_id: 2,
      name: "Khách Hàng Demo",
      phone: "0987654321",
      email: "demo@bagstore.vn",
      address: "456 Cầu Giấy, Hà Nội",
      note: "Giao giờ hành chính",
      payment_method: "cod",
      status: 1,
      total_amount: 3880000,
      created_at: "2026-01-11T10:20:00Z",
      order_details: [
        {
          id: 1,
          product_id: 1,
          product: products[0],
          qty: 1,
          price: 3880000,
          amount: 3880000,
        },
      ],
    },
  ];

  const banners = [
    { id: 1, name: "Bộ Sưu Tập 2026", image: "/image/banner.jpg", link: "/product", position: "slideshow", status: 1 },
  ];

  const topics = [{ id: 1, name: "Xu hướng thời trang", slug: "xu-huong-thoi-trang", status: 1 }];
  const contacts = [
    { id: 1, name: "Nguyễn Lan", email: "lan@example.com", phone: "0912345678", title: "Tư vấn size túi", content: "Mẫu Hermes Classic có màu nâu không?", status: 1, created_at: nowIso() },
  ];

  return { categories, products, promotions, posts, users, orders, banners, topics, contacts, menus: [], stockins: [], settings: {} };
};

const loadState = () => {
  if (typeof window === "undefined") return createSeedState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  const seed = createSeedState();
  saveState(seed);
  return seed;
};

const saveState = (state) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
};

const parseBody = (data) => {
  if (!data) return {};
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  if (typeof FormData !== "undefined" && data instanceof FormData) {
    const obj = {};
    data.forEach((v, k) => {
      if (typeof v === "string") obj[k] = v;
    });
    return obj;
  }
  return data;
};

const ok = (config, data, status = 200) => ({
  data,
  status,
  statusText: "OK",
  headers: { "content-type": "application/json" },
  config,
});

export const demoAdapter = async (config) => {
  const state = loadState();
  const method = (config.method || "get").toLowerCase();
  const rawPath = (config.url || "").replace(/^https?:\/\/[^/]+\/api/, "").split("?")[0];
  const url = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  const queryStr = (config.url || "").split("?")[1] || "";
  const params = new URLSearchParams(queryStr);
  if (config.params) {
    Object.entries(config.params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") params.set(k, String(v));
    });
  }
  const body = parseBody(config.data);

  // --- AUTH ---
  if (url === "/login" && method === "post") {
    const identifier = (body.email || body.username || "demo@bagstore.vn").trim().toLowerCase();
    let user = state.users.find(
      (u) => u.email.toLowerCase() === identifier || u.username.toLowerCase() === identifier
    );
    if (!user) {
      const isAdmin = identifier.includes("admin");
      user = {
        id: Date.now(),
        name: body.email?.split("@")[0] || "Khách Demo",
        username: identifier.split("@")[0],
        email: identifier.includes("@") ? identifier : `${identifier}@bagstore.vn`,
        phone: "0900000000",
        address: "TP. Hồ Chí Minh",
        roles: isAdmin ? "admin" : "customer",
        role: isAdmin ? "admin" : "customer",
        created_at: nowIso(),
      };
      state.users.push(user);
      saveState(state);
    }
    return ok(config, {
      status: true,
      message: "Đăng nhập demo thành công!",
      token: `demo-token-${user.id}`,
      access_token: `demo-token-${user.id}`,
      user,
      data: { user, token: `demo-token-${user.id}` },
    });
  }

  if (url === "/register" && method === "post") {
    const email = (body.email || `user${Date.now()}@bagstore.vn`).trim();
    const user = {
      id: Date.now(),
      name: body.name || body.username || email.split("@")[0],
      username: body.username || email.split("@")[0],
      email,
      phone: body.phone || "",
      address: body.address || "",
      roles: "customer",
      role: "customer",
      created_at: nowIso(),
    };
    state.users.push(user);
    saveState(state);
    return ok(config, {
      status: true,
      message: "Đăng ký demo thành công!",
      token: `demo-token-${user.id}`,
      user,
    });
  }

  // --- PRODUCTS ---
  if (url === "/products" && method === "get") {
    let list = [...state.products];
    const search = (params.get("search") || params.get("q") || "").trim().toLowerCase();
    if (search) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          (p.description || "").toLowerCase().includes(search)
      );
    }
    const categoryId = params.get("category_id");
    if (categoryId) list = list.filter((p) => String(p.category_id) === categoryId);
    const limit = Number(params.get("limit") || list.length || 40);
    const page = Number(params.get("page") || 1);
    const start = (page - 1) * limit;
    const paged = list.slice(start, start + limit);
    return ok(config, {
      status: true,
      data: { data: paged, current_page: page, total: list.length, last_page: Math.max(1, Math.ceil(list.length / limit)) },
    });
  }
  if (url === "/products" && method === "post") {
    const cat = state.categories.find((c) => c.id === Number(body.category_id)) || state.categories[0];
    const created = {
      id: Date.now(),
      name: body.name || "Sản phẩm mới",
      slug: (body.name || "san-pham").toLowerCase().replace(/\s+/g, "-"),
      category_id: cat.id,
      category: cat,
      price_buy: Number(body.price_buy || body.price || 990000),
      price: Number(body.price_buy || body.price || 990000),
      qty: Number(body.qty || 10),
      thumbnail: "tui-xach-nu-b012a.jpg",
      thumbnail_url: "/image/tui-xach-nu-b012a.jpg",
      description: body.description || "",
      status: 1,
      created_at: nowIso(),
    };
    state.products.unshift(created);
    saveState(state);
    return ok(config, { status: true, data: created });
  }
  const prodMatch = url.match(/^\/products\/([^/]+)$/);
  if (prodMatch) {
    const key = prodMatch[1];
    const idx = state.products.findIndex((p) => String(p.id) === key || p.slug === key);
    if (method === "get") {
      return ok(config, { status: idx >= 0, data: idx >= 0 ? state.products[idx] : null }, idx >= 0 ? 200 : 404);
    }
    if ((method === "post" || method === "put") && idx >= 0) {
      state.products[idx] = { ...state.products[idx], ...body };
      saveState(state);
      return ok(config, { status: true, data: state.products[idx] });
    }
    if (method === "delete" && idx >= 0) {
      state.products.splice(idx, 1);
      saveState(state);
      return ok(config, { status: true, message: "Deleted" });
    }
  }

  // --- PROMOTIONS ---
  if (url.toLowerCase() === "/promotion" && method === "get") {
    return ok(config, { status: true, data: { data: state.promotions, total: state.promotions.length } });
  }
  if (url.toLowerCase() === "/promotion" && method === "post") {
    const item = { id: Date.now(), status: 1, ...body };
    state.promotions.unshift(item);
    saveState(state);
    return ok(config, { status: true, data: item });
  }
  const promoMatch = url.match(/^\/promotion\/(\d+)$/i);
  if (promoMatch && method === "delete") {
    const id = Number(promoMatch[1]);
    state.promotions = state.promotions.filter((p) => p.id !== id);
    saveState(state);
    return ok(config, { status: true });
  }

  // --- CATEGORIES ---
  if (url === "/category" && method === "get") {
    return ok(config, { status: true, data: { data: state.categories, total: state.categories.length } });
  }
  if (url === "/category" && method === "post") {
    const item = { id: Date.now(), status: 1, image: "tui-xach-nu-b012a.jpg", ...body };
    state.categories.push(item);
    saveState(state);
    return ok(config, { status: true, data: item });
  }
  const catMatch = url.match(/^\/category\/([^/]+)$/);
  if (catMatch) {
    const key = catMatch[1];
    const idx = state.categories.findIndex((c) => String(c.id) === key || c.slug === key);
    if (method === "get") return ok(config, { status: idx >= 0, data: idx >= 0 ? state.categories[idx] : null });
    if (method === "put" && idx >= 0) {
      state.categories[idx] = { ...state.categories[idx], ...body };
      saveState(state);
      return ok(config, { status: true, data: state.categories[idx] });
    }
    if (method === "delete" && idx >= 0) {
      state.categories.splice(idx, 1);
      saveState(state);
      return ok(config, { status: true });
    }
  }

  // --- POSTS ---
  if ((url === "/posts" || url === "/post") && method === "get") {
    return ok(config, { status: true, data: { data: state.posts, total: state.posts.length } });
  }
  if ((url === "/posts" || url === "/post") && method === "post") {
    const item = { id: Date.now(), created_at: nowIso(), image: "/image/banner.jpg", image_url: "/image/banner.jpg", status: 1, ...body };
    state.posts.unshift(item);
    saveState(state);
    return ok(config, { status: true, data: item });
  }
  const postMatch = url.match(/^\/posts?\/([^/]+)$/);
  if (postMatch) {
    const key = postMatch[1];
    const idx = state.posts.findIndex((p) => String(p.id) === key || p.slug === key);
    if (method === "get") return ok(config, { status: idx >= 0, data: idx >= 0 ? state.posts[idx] : null });
    if ((method === "post" || method === "put") && idx >= 0) {
      state.posts[idx] = { ...state.posts[idx], ...body };
      saveState(state);
      return ok(config, { status: true, data: state.posts[idx] });
    }
    if (method === "delete" && idx >= 0) {
      state.posts.splice(idx, 1);
      saveState(state);
      return ok(config, { status: true });
    }
  }

  // --- ORDERS ---
  if ((url === "/orders" || url === "/admin/orders") && method === "get") {
    return ok(config, { status: true, data: { data: state.orders, total: state.orders.length } });
  }
  if (url === "/orders" && method === "post") {
    const order = {
      id: 100 + state.orders.length + 1,
      status: 1,
      created_at: nowIso(),
      ...body,
    };
    state.orders.unshift(order);
    saveState(state);
    return ok(config, { status: true, message: "Đặt hàng demo thành công!", data: order, order });
  }
  const orderMatch = url.match(/^\/(?:admin\/)?orders\/(\d+)(?:\/cancel)?$/);
  if (orderMatch) {
    const id = Number(orderMatch[1]);
    const idx = state.orders.findIndex((o) => o.id === id);
    if (method === "get") return ok(config, { status: idx >= 0, data: idx >= 0 ? state.orders[idx] : null });
    if (method === "put" && idx >= 0) {
      state.orders[idx].status = url.endsWith("/cancel") ? 0 : body.status ?? state.orders[idx].status;
      saveState(state);
      return ok(config, { status: true, data: state.orders[idx] });
    }
  }

  // --- USERS ---
  if (url === "/users" && method === "get") {
    return ok(config, { status: true, data: { data: state.users, total: state.users.length } });
  }
  if (url === "/user/profile" || url === "/profile" || url === "/user/update-profile") {
    const saved = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("user") || "null") : null;
    const u = saved || state.users[1];
    if (method === "put" || method === "post") {
      Object.assign(u, body);
      if (typeof window !== "undefined") localStorage.setItem("user", JSON.stringify(u));
    }
    return ok(config, { status: true, message: "Cập nhật thông tin demo thành công!", data: u, user: u });
  }
  if (url === "/user/change-password" && (method === "put" || method === "post")) {
    return ok(config, { status: true, message: "Đổi mật khẩu demo thành công!" });
  }

  // --- BANNERS / TOPICS / CONTACTS / GENERIC ---
  if (url === "/banners" || url === "/banner") return ok(config, { status: true, data: { data: state.banners } });
  if (url === "/topics" || url === "/topic") return ok(config, { status: true, data: { data: state.topics } });
  if (url === "/contacts" || url === "/contact") {
    if (method === "post") {
      const item = { id: Date.now(), status: 1, created_at: nowIso(), ...body };
      state.contacts.unshift(item);
      saveState(state);
      return ok(config, { status: true, message: "Đã gửi liên hệ demo!", data: item });
    }
    return ok(config, { status: true, data: { data: state.contacts } });
  }

  return ok(config, { status: true, data: { data: [] }, message: `Demo mock for ${method.toUpperCase()} ${url}` });
};

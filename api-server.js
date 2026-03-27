// ============================================
// Makky's Signatures - Magazine API (Node.js/Express Backend)
// This file runs on a server to provide dynamic content
// ============================================

const express = require("express");
const cors = require("cors");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ============================================
// SAMPLE DATABASE - In production, use real database
// ============================================

let magazines = [
  {
    id: 1,
    title: "Ankara Elegance - Women's Gown",
    category: "Ankara Collection",
    description:
      "Vibrant wax print fabrics in elegant women's gown silhouettes, perfect for formal occasions and cultural celebrations",
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=500&fit=crop",
    difficulty: "Beginner",
    color: "#FF6B6B",
    tags: [
      "ankara",
      "wax print",
      "nigerian",
      "women",
      "gown",
      "formal",
      "cultural",
    ],
    views: 2450,
    likes: 892,
    createdAt: new Date("2026-03-20"),
  },
  {
    id: 2,
    title: "Aso Oke Royalty - Men's Agbada",
    category: "Aso Oke Collection",
    description:
      "Handwoven Yoruba cloth crafted into majestic men's agbada, symbolizing prestige and cultural heritage",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=500&fit=crop",
    difficulty: "Advanced",
    color: "#4ECDC4",
    tags: [
      "aso oke",
      "yoruba",
      "handwoven",
      "men",
      "agbada",
      "traditional",
      "luxury",
    ],
    views: 1892,
    likes: 634,
    createdAt: new Date("2026-03-18"),
  },
  {
    id: 3,
    title: "Adire Indigo Dreams - Unisex Top",
    category: "Adire Collection",
    description:
      "Tie-dye resist technique creating beautiful blue patterns on unisex cotton tops, wearable by both men and women",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=500&fit=crop",
    difficulty: "Intermediate",
    color: "#45B7D1",
    tags: ["adire", "tie-dye", "indigo", "unisex", "top", "resist", "artisan"],
    views: 3123,
    likes: 1024,
    createdAt: new Date("2026-03-22"),
  },
  {
    id: 4,
    title: "Kente Inspired Modern - Women's Wrapper",
    category: "Kente Collection",
    description:
      "Contemporary take on Ghanaian Kente cloth adapted into elegant women's wrapper styles with Nigerian design elements",
    image:
      "https://images.unsplash.com/photo-1506629905607-0b5b8b5b9b5b?w=400&h=500&fit=crop",
    difficulty: "Intermediate",
    color: "#F9CA24",
    tags: [
      "kente",
      "ghanian",
      "woven",
      "women",
      "wrapper",
      "bright",
      "cultural",
    ],
    views: 1654,
    likes: 567,
    createdAt: new Date("2026-03-19"),
  },
  {
    id: 5,
    title: "Lace Heritage - Women's Blouse",
    category: "Lace Collection",
    description:
      "Delicate Nigerian lace crafted into sophisticated women's blouses perfect for weddings and special occasions",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=500&fit=crop",
    difficulty: "Beginner",
    color: "#6C5CE7",
    tags: [
      "lace",
      "nigerian",
      "delicate",
      "women",
      "blouse",
      "occasion",
      "elegant",
    ],
    views: 2789,
    likes: 876,
    createdAt: new Date("2026-03-21"),
  },
  {
    id: 6,
    title: "Buba Blouse Chic - Men's Buba",
    category: "Buba Collection",
    description:
      "Traditional Northern Nigerian buba designs for men with modern embroidery and contemporary cuts",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop",
    difficulty: "Intermediate",
    color: "#A29BFE",
    tags: ["buba", "northern", "traditional", "men", "embroidered", "flair"],
    views: 1432,
    likes: 445,
    createdAt: new Date("2026-03-17"),
  },
  {
    id: 7,
    title: "Wrapper Wonders - Women's Skirt",
    category: "Wrapper Collection",
    description:
      "Versatile wrapper fabric transformed into stylish women's skirts that can be worn in multiple ways",
    image:
      "https://images.unsplash.com/photo-1582582494368-986c84ab8bc6?w=400&h=500&fit=crop",
    difficulty: "Beginner",
    color: "#FD79A8",
    tags: [
      "wrapper",
      "versatile",
      "women",
      "skirt",
      "multi-way",
      "practical",
      "stylish",
    ],
    views: 2134,
    likes: 723,
    createdAt: new Date("2026-03-23"),
  },
  {
    id: 8,
    title: "George Wrapper Glam - Men's Outfit",
    category: "George Collection",
    description:
      "Luxurious George fabric crafted into sophisticated men's complete outfits with matching accessories",
    image:
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=500&fit=crop",
    difficulty: "Intermediate",
    color: "#00B894",
    tags: [
      "george",
      "luxurious",
      "men",
      "outfit",
      "sophisticated",
      "patterned",
      "premium",
    ],
    views: 1987,
    likes: 654,
    createdAt: new Date("2026-03-16"),
  },
  {
    id: 9,
    title: "Agbada Majesty - Men's Formal",
    category: "Agbada Collection",
    description:
      "Traditional men's agbada with contemporary design elements, perfect for weddings and formal ceremonies",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
    difficulty: "Advanced",
    color: "#E17055",
    tags: [
      "agbada",
      "traditional",
      "men",
      "formal",
      "majestic",
      "wedding",
      "ceremony",
    ],
    views: 1678,
    likes: 523,
    createdAt: new Date("2026-03-15"),
  },
  {
    id: 10,
    title: "Headwrap Artistry - Women's Gele",
    category: "Headwrap Collection",
    description:
      "Creative gele (headwrap) styles and turbans for women, featuring various tying techniques and patterns",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=500&fit=crop",
    difficulty: "Beginner",
    color: "#FDCB6E",
    tags: [
      "headwrap",
      "gele",
      "women",
      "turban",
      "protective",
      "stylish",
      "cultural",
    ],
    views: 2341,
    likes: 789,
    createdAt: new Date("2026-03-24"),
  },
  {
    id: 11,
    title: "Ankara Street Style - Unisex Jacket",
    category: "Street Collection",
    description:
      "Urban-inspired Ankara designs transformed into unisex jackets perfect for contemporary Nigerian street wear",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=500&fit=crop",
    difficulty: "Beginner",
    color: "#E84393",
    tags: [
      "ankara",
      "street style",
      "unisex",
      "jacket",
      "urban",
      "everyday",
      "casual",
    ],
    views: 2890,
    likes: 945,
    createdAt: new Date("2026-03-25"),
  },
  {
    id: 12,
    title: "Embroidery Excellence - Women's Dress",
    category: "Embroidery Collection",
    description:
      "Intricate hand embroidery on traditional Nigerian fabrics, crafted into elegant women's dresses",
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=500&fit=crop",
    difficulty: "Advanced",
    color: "#00CEC9",
    tags: [
      "embroidery",
      "handwork",
      "women",
      "dress",
      "intricate",
      "traditional",
      "detailed",
    ],
    views: 1456,
    likes: 478,
    createdAt: new Date("2026-03-14"),
  },
  {
    id: 13,
    title: "Senator Style - Men's Suit",
    category: "Senator Collection",
    description:
      "Classic Senator suits made from premium Nigerian fabrics, featuring traditional patterns with modern tailoring",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
    difficulty: "Advanced",
    color: "#2D3436",
    tags: [
      "senator",
      "suit",
      "men",
      "formal",
      "classic",
      "premium",
      "tailored",
    ],
    views: 3210,
    likes: 1123,
    createdAt: new Date("2026-03-26"),
  },
  {
    id: 14,
    title: "Iro and Buba - Women's Traditional",
    category: "Iro Buba Collection",
    description:
      "Complete iro (wrapper) and buba (blouse) sets for women, featuring authentic Nigerian traditional wear",
    image:
      "https://images.unsplash.com/photo-1582582494368-986c84ab8bc6?w=400&h=500&fit=crop",
    difficulty: "Intermediate",
    color: "#E84393",
    tags: [
      "iro",
      "buba",
      "women",
      "traditional",
      "complete",
      "authentic",
      "set",
    ],
    views: 2678,
    likes: 834,
    createdAt: new Date("2026-03-27"),
  },
  {
    id: 15,
    title: "Kaftan Elegance - Unisex Kaftan",
    category: "Kaftan Collection",
    description:
      "Flowing kaftan designs suitable for both men and women, made from luxurious Nigerian fabrics",
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop",
    difficulty: "Intermediate",
    color: "#FDCB6E",
    tags: ["kaftan", "unisex", "flowing", "luxurious", "elegant", "versatile"],
    views: 1987,
    likes: 756,
    createdAt: new Date("2026-03-28"),
  },
  {
    id: 16,
    title: "Dashiki Modern - Men's Dashiki",
    category: "Dashiki Collection",
    description:
      "Contemporary dashiki designs for men, blending traditional African prints with modern silhouettes",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
    difficulty: "Beginner",
    color: "#6C5CE7",
    tags: [
      "dashiki",
      "men",
      "contemporary",
      "african",
      "modern",
      "print",
      "silhouette",
    ],
    views: 2345,
    likes: 678,
    createdAt: new Date("2026-03-29"),
  },
  {
    id: 17,
    title: "Jumpsuit Chic - Women's Jumpsuit",
    category: "Jumpsuit Collection",
    description:
      "Stylish jumpsuit designs for women made from Ankara and other Nigerian fabrics, perfect for modern occasions",
    image:
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=500&fit=crop",
    difficulty: "Intermediate",
    color: "#A29BFE",
    tags: [
      "jumpsuit",
      "women",
      "stylish",
      "ankara",
      "modern",
      "occasion",
      "chic",
    ],
    views: 1876,
    likes: 623,
    createdAt: new Date("2026-03-30"),
  },
  {
    id: 18,
    title: "Cap and Agbada - Men's Complete",
    category: "Complete Collection",
    description:
      "Complete men's traditional outfit including agbada, cap, and accessories, all made from premium fabrics",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=500&fit=crop",
    difficulty: "Advanced",
    color: "#00B894",
    tags: [
      "cap",
      "agbada",
      "men",
      "complete",
      "traditional",
      "outfit",
      "accessories",
    ],
    views: 3123,
    likes: 987,
    createdAt: new Date("2026-03-31"),
  },
  {
    id: 19,
    title: "Maternity Chic - Women's Maternity",
    category: "Maternity Collection",
    description:
      "Beautiful maternity wear for expectant mothers, designed with comfort and elegance using Nigerian fabrics",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=500&fit=crop",
    difficulty: "Intermediate",
    color: "#FD79A8",
    tags: [
      "maternity",
      "women",
      "pregnancy",
      "comfort",
      "elegant",
      "nigerian",
      "design",
    ],
    views: 1654,
    likes: 543,
    createdAt: new Date("2026-04-01"),
  },
  {
    id: 20,
    title: "Corporate Wear - Unisex Office",
    category: "Corporate Collection",
    description:
      "Professional office wear suitable for both men and women, made from high-quality Nigerian fabrics",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=500&fit=crop",
    difficulty: "Beginner",
    color: "#636E72",
    tags: [
      "corporate",
      "unisex",
      "office",
      "professional",
      "business",
      "quality",
      "formal",
    ],
    views: 2789,
    likes: 876,
    createdAt: new Date("2026-04-02"),
  },
];

// ============================================
// API ENDPOINTS
// ============================================

// GET all magazines
app.get("/api/magazines", (req, res) => {
  try {
    const { category, difficulty, sort, limit } = req.query;

    let filtered = [...magazines];

    // Filter by category
    if (category) {
      filtered = filtered.filter(
        (m) => m.category.toLowerCase() === category.toLowerCase(),
      );
    }

    // Filter by difficulty
    if (difficulty) {
      filtered = filtered.filter(
        (m) => m.difficulty.toLowerCase() === difficulty.toLowerCase(),
      );
    }

    // Sort
    if (sort === "newest") {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sort === "popular") {
      filtered.sort((a, b) => b.views - a.views);
    } else if (sort === "trending") {
      filtered.sort((a, b) => b.likes - a.likes);
    }

    // Limit results
    const maxResults = parseInt(limit) || 10;
    filtered = filtered.slice(0, maxResults);

    res.json({
      success: true,
      count: filtered.length,
      data: filtered,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// GET single magazine
app.get("/api/magazines/:id", (req, res) => {
  try {
    const magazine = magazines.find((m) => m.id == req.params.id);

    if (!magazine) {
      return res.status(404).json({
        success: false,
        error: "Magazine not found",
      });
    }

    res.json({
      success: true,
      data: magazine,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// GET magazines by category
app.get("/api/magazines/category/:category", (req, res) => {
  try {
    const category = req.params.category;
    const filtered = magazines.filter(
      (m) => m.category.toLowerCase() === category.toLowerCase(),
    );

    res.json({
      success: true,
      category: category,
      count: filtered.length,
      data: filtered,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// GET trending magazines
app.get("/api/magazines/trending", (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 6;
    const trending = magazines
      .sort((a, b) => b.likes + b.views - (a.likes + a.views))
      .slice(0, limit);

    res.json({
      success: true,
      count: trending.length,
      data: trending,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// POST new magazine (Admin)
app.post("/api/magazines", (req, res) => {
  try {
    const { title, category, description, image, difficulty, color, tags } =
      req.body;

    if (!title || !category || !description) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields",
      });
    }

    const newMagazine = {
      id: Math.max(...magazines.map((m) => m.id)) + 1,
      title,
      category,
      description,
      image,
      difficulty: difficulty || "Intermediate",
      color: color || "#D4AF37",
      tags: tags || [],
      views: 0,
      likes: 0,
      createdAt: new Date(),
    };

    magazines.push(newMagazine);

    res.status(201).json({
      success: true,
      message: "Magazine created successfully",
      data: newMagazine,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// PUT update magazine
app.put("/api/magazines/:id", (req, res) => {
  try {
    const magazine = magazines.find((m) => m.id == req.params.id);

    if (!magazine) {
      return res.status(404).json({
        success: false,
        error: "Magazine not found",
      });
    }

    // Update fields
    const updates = req.body;
    Object.assign(magazine, updates);

    res.json({
      success: true,
      message: "Magazine updated successfully",
      data: magazine,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// DELETE magazine
app.delete("/api/magazines/:id", (req, res) => {
  try {
    const index = magazines.findIndex((m) => m.id == req.params.id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        error: "Magazine not found",
      });
    }

    const deleted = magazines.splice(index, 1);

    res.json({
      success: true,
      message: "Magazine deleted successfully",
      data: deleted[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Like a magazine
app.post("/api/magazines/:id/like", (req, res) => {
  try {
    const magazine = magazines.find((m) => m.id == req.params.id);

    if (!magazine) {
      return res.status(404).json({
        success: false,
        error: "Magazine not found",
      });
    }

    magazine.likes += 1;

    res.json({
      success: true,
      message: "Magazine liked!",
      likes: magazine.likes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// View a magazine
app.post("/api/magazines/:id/view", (req, res) => {
  try {
    const magazine = magazines.find((m) => m.id == req.params.id);

    if (!magazine) {
      return res.status(404).json({
        success: false,
        error: "Magazine not found",
      });
    }

    magazine.views += 1;

    res.json({
      success: true,
      message: "View counted!",
      views: magazine.views,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// GET all categories
app.get("/api/categories", (req, res) => {
  const categories = [...new Set(magazines.map((m) => m.category))];
  res.json({
    success: true,
    count: categories.length,
    data: categories,
  });
});

// GET statistics
app.get("/api/statistics", (req, res) => {
  const stats = {
    totalMagazines: magazines.length,
    totalViews: magazines.reduce((sum, m) => sum + m.views, 0),
    totalLikes: magazines.reduce((sum, m) => sum + m.likes, 0),
    categories: [...new Set(magazines.map((m) => m.category))].length,
    avgViews: Math.round(
      magazines.reduce((sum, m) => sum + m.views, 0) / magazines.length,
    ),
    avgLikes: Math.round(
      magazines.reduce((sum, m) => sum + m.likes, 0) / magazines.length,
    ),
  };

  res.json({
    success: true,
    data: stats,
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: "Internal server error",
  });
});

// ============================================
// START SERVER
// ============================================

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✨ Makky's Signatures API running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api-docs`);
});

module.exports = app;

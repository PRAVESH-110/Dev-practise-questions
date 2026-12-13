app.get("/api/products", async (req, res) => {
  try {
    const { searchTerm } = req.query;

    if (typeof searchTerm !== "string" || !searchTerm.trim()) {
      return res.status(400).json({
        message: "Search term is required",
        data: [],
      });
    }

    const search = searchTerm.trim();

    const products = await Products.find({
      name: {
        $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        $options: "i",
      },
    })
    .limit(50)
    .sortBy({createdAt:-1});

    return res.status(200).json({
      message: "Search completed",
      data: products,
    });
  } catch (error) {
    console.error("Product search failed:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
});
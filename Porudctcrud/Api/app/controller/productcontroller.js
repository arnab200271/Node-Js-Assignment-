const productDetails = require("../model/productmodel");

class productApi {
  async createproduct(req, res) {
    try {
      //console.log(req.body)
      const {
        name,
        sizes = [],
        colors = [],
        price,
        brand,
        images,
        description,
      } = req.body;
      const productData = await productDetails.create({
        name,
        sizes,
        colors,
        price,
        brand,
        images,
        description,
      });
      return res.status(200).json({
        success: true,
        prodData: productData,
        message: "product create successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "product not created",
      });
    }
  }

  async getProuct(req, res) {
    try {
      const proditems = await productDetails.find({
        $or: [{ isdeleted: false }, { isdeleted: { $exists: false } }],
      });
      return res.status(201).json({
        success: true,
        prodData: proditems,
        message: "product get successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async editProduct(req, res) {
    try {
      const { id } = req.params;
      const editprod = await productDetails.findById(id);
      if (!editprod) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }
      return res.status(200).json({
        success: true,
        prodData: editprod,
        message: "product editing",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async updateProduct(req, res) {
    try {
      //console.log(req.body)
      const id = req.params.id;
      if (!id) {
        return res.status(404).json({
          success: false,
          message: "id required for update",
        });
      }
      const updateitems = await productDetails.findByIdAndUpdate(id, req.body, {
        new: true,
      });
      return res.status(200).json({
        success: true,
        prodData: updateitems,
        message: "updated successfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async filterProduct(req, res) {
    try {
      const { colors, sizes } = req.query;
      const filter = {};
      if (colors) {
        filter.colors = { $in: [colors] };
      }
      if (sizes) {
        filter.sizes = { $in: [sizes] };
      }
      const findprod = await productDetails.find(filter);
      return res.status(200).json({
        success: true,
        filterData: findprod,
        message: "product found",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async filterprodPrice(req, res) {
    try {
      const { minprice, maxprice } = req.params;
      //console.log(minprice,maxprice)
      const filterbyprice = await productDetails.find({
        price: { $gte: minprice, $lte: maxprice },
      });
      return res.status(200).json({
        success: true,
        filterData: filterbyprice,
        message: "product getting successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async movetoTrash(req, res) {
    try {
      const { id } = req.params;
      const product = await productDetails.findByIdAndUpdate(
        id,
        { isdeleted: true, deletedAt: new Date() },
        { new: true },
      );
      if (!product) {
        return res.status(404).json({
          success: false,
          message: "product not found",
        });
      }
      return res.status(200).json({
        success: true,
        message: "Product moved to trash",
        data: product,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async getTrashProducts(req, res) {
    try {
      const trashItems = await productDetails.find({
        isdeleted: true,
      });

      return res.status(200).json({
        success: true,
        data: trashItems,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new productApi();

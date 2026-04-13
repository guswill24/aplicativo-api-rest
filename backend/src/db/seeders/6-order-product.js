const { ORDER_PRODUCT_TABLE } = require('../models/order-product.model');
const { ORDER_TABLE } = require('../models/order.model');
const { PRODUCT_TABLE } = require('../models/product.model');

module.exports = {
  up: async (queryInterface) => {
    if (queryInterface.context) {
      queryInterface = queryInterface.context;
    }
    const [existing] = await queryInterface.sequelize.query(
      `SELECT COUNT(*) AS count FROM "${ORDER_PRODUCT_TABLE}"`
    );
    if (parseInt(existing[0].count) > 0) return;

    const [orders] = await queryInterface.sequelize.query(
      `SELECT id FROM "${ORDER_TABLE}" ORDER BY id LIMIT 1`
    );
    const [products] = await queryInterface.sequelize.query(
      `SELECT id FROM "${PRODUCT_TABLE}" ORDER BY id LIMIT 2`
    );
    return queryInterface.bulkInsert(ORDER_PRODUCT_TABLE, [
      {
        amount: 2,
        order_id: orders[0].id,
        product_id: products[0].id,
        created_at: new Date()
      },
      {
        amount: 2,
        order_id: orders[0].id,
        product_id: products[1].id,
        created_at: new Date()
      },
    ]);
  },
  down: (queryInterface) => {
    if (queryInterface.context) {
      queryInterface = queryInterface.context;
    }
    return queryInterface.bulkDelete(ORDER_PRODUCT_TABLE, null, {});
  }
};

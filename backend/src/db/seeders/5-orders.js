const { ORDER_TABLE } = require('./../models/order.model');
const { CUSTOMER_TABLE } = require('./../models/customer.model');

module.exports = {
  up: async (queryInterface) => {
    if (queryInterface.context) {
      queryInterface = queryInterface.context;
    }
    const [existing] = await queryInterface.sequelize.query(
      `SELECT COUNT(*) AS count FROM "${ORDER_TABLE}"`
    );
    if (parseInt(existing[0].count) > 0) return;

    const [customers] = await queryInterface.sequelize.query(
      `SELECT id FROM "${CUSTOMER_TABLE}" ORDER BY id LIMIT 1`
    );
    return queryInterface.bulkInsert(ORDER_TABLE, [
      {
        customer_id: customers[0].id,
        created_at: new Date()
      },
    ]);
  },
  down: (queryInterface) => {
    if (queryInterface.context) {
      queryInterface = queryInterface.context;
    }
    return queryInterface.bulkDelete(ORDER_TABLE, null, {});
  }
};

const { CUSTOMER_TABLE } = require('./../models/customer.model');
const { USER_TABLE } = require('./../models/user.model');

module.exports = {
  up: async (queryInterface) => {
    if (queryInterface.context) {
      queryInterface = queryInterface.context;
    }
    const [users] = await queryInterface.sequelize.query(
      `SELECT id FROM "${USER_TABLE}" WHERE email = 'customer@mail.com'`
    );
    return queryInterface.bulkInsert(CUSTOMER_TABLE, [
      {
        name: 'Juanita',
        last_name: 'Perez',
        phone: '7830601',
        user_id: users[0].id,
        created_at: new Date()
      },
    ], { ignoreDuplicates: true });
  },
  down: (queryInterface) => {
    if (queryInterface.context) {
      queryInterface = queryInterface.context;
    }
    return queryInterface.bulkDelete(CUSTOMER_TABLE, null, {});
  }
};

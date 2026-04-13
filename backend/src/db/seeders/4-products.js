const { PRODUCT_TABLE } = require('../models/product.model');
const { CATEGORY_TABLE } = require('../models/category.model');

module.exports = {
  up: async (queryInterface) => {
    if (queryInterface.context) {
      queryInterface = queryInterface.context;
    }
    const [existing] = await queryInterface.sequelize.query(
      `SELECT COUNT(*) AS count FROM "${PRODUCT_TABLE}"`
    );
    if (parseInt(existing[0].count) > 0) return;

    const [categories] = await queryInterface.sequelize.query(
      `SELECT id FROM "${CATEGORY_TABLE}" ORDER BY id`
    );
    const cat1 = categories[0].id;
    const cat2 = categories[1].id;
    return queryInterface.bulkInsert(PRODUCT_TABLE, [
      {
        name: 'Product 1',
        image: 'https://api.lorem.space/image/game?w=150&h=220',
        description: 'bla bla bla',
        price: 100,
        category_id: cat1,
        created_at: new Date()
      },
      {
        name: 'Product 2',
        image: 'https://api.lorem.space/image/game?w=150&h=220',
        description: 'bla bla bla',
        price: 200,
        category_id: cat1,
        created_at: new Date()
      },
      {
        name: 'Product 3',
        image: 'https://api.lorem.space/image/game?w=150&h=220',
        description: 'bla bla bla',
        price: 300,
        category_id: cat2,
        created_at: new Date()
      },
      {
        name: 'Product 4',
        image: 'https://api.lorem.space/image/game?w=150&h=220',
        description: 'bla bla bla',
        price: 400,
        category_id: cat2,
        created_at: new Date()
      }
    ]);
  },
  down: (queryInterface) => {
    if (queryInterface.context) {
      queryInterface = queryInterface.context;
    }
    return queryInterface.bulkDelete(PRODUCT_TABLE, null, {});
  }
};

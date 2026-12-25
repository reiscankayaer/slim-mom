const path = require('node:path');
const mongoose = require('mongoose');
const Product = require('../models/product');
const products = require('../data/products.json');

require('dotenv').config({
  path: path.join(__dirname, '../.env'),
  quiet: true,
});

const seedProducts = async () => {
  if (!process.env.DB_URI) throw new Error('DB_URI is missing.');

  const ids = new Set();

  const operations = await Promise.all(
    products.map(async ({ _id, ...fields }) => {
      const id = _id.$oid;

      if (!mongoose.isObjectIdOrHexString(id) || ids.has(id)) {
        throw new Error(`Invalid or duplicate product ID: ${id}`);
      }

      ids.add(id);

      const product = new Product({ _id: id, ...fields });
      await product.validate();

      const { _id: productId, ...data } = product.toObject();

      return {
        updateOne: {
          filter: { _id: productId },
          update: { $setOnInsert: data },
          upsert: true,
        },
      };
    })
  );

  try {
    await mongoose.connect(process.env.DB_URI);

    const result = await Product.bulkWrite(operations);
    const count = await Product.countDocuments({
      _id: { $in: [...ids] },
    });

    if (count !== products.length) {
      throw new Error('Product count mismatch.');
    }

    process.stdout.write(
      `Products verified: ${count}; inserted: ${result.upsertedCount}\n`
    );
  } finally {
    await mongoose.disconnect();
  }
};

seedProducts().catch((error) => {
  process.stderr.write(`Product seed failed: ${error.name}\n`);
  process.exitCode = 1;
});

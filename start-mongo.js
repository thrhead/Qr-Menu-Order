const { MongoMemoryServer } = require('mongodb-memory-server');

(async () => {
  const mongod = await MongoMemoryServer.create({
    instance: {
      port: 27017,
      dbName: 'orderworder'
    }
  });
  console.log(`MongoDB started at ${mongod.getUri()}`);
})();

import { Bolt } from 'bolt-db';

const boltClient = new Bolt({
  // Configuration options for connecting to the Bolt Database
  url: process.env.BOLT_DB_URL || 'bolt://localhost:7687',
  username: process.env.BOLT_DB_USERNAME || 'neo4j',
  password: process.env.BOLT_DB_PASSWORD || 'password',
});

export const connect = async () => {
  try {
    await boltClient.connect();
    console.log('Connected to Bolt Database');
  } catch (error) {
    console.error('Error connecting to Bolt Database:', error);
    throw error;
  }
};

export const disconnect = async () => {
  try {
    await boltClient.disconnect();
    console.log('Disconnected from Bolt Database');
  } catch (error) {
    console.error('Error disconnecting from Bolt Database:', error);
    throw error;
  }
};

export default boltClient;
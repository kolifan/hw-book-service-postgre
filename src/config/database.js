import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import {Sequelize} from "sequelize";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.resolve(__dirname, '../../.env') // под твою структуру
});

const isSsl = process.env.DB_SSL === 'true';

const sequelize = new Sequelize(
    process.env.DB_NAME || 'test',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || '',
    {
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        dialect: process.env.DB_DIALECT || 'postgres',
        logging: process.env.NODE_ENV === 'development' ? console.log : false,
        define: {
            timestamps: false,
        },
        dialectOptions: isSsl
            ? {
                ssl: {
                    require: true,
                    rejectUnauthorized: false
                }
            }
            : {}
    }
);

// DB connection
const dbConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

export { sequelize, dbConnection };
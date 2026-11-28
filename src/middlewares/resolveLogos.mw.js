const fs = require('fs/promises');
const path = require('path');

const { staticPath } = require('../config/staticConfig');

module.exports.resolveCarLogo = async (req, res, next) => {
    try {
        if (!req.file) {
            const sourceFilename = 'unknown_car.png';
            const sourcePath = path.resolve(staticPath, 'images', 'examples', sourceFilename);

            const now = new Date(Date.now());
            const pad = (n) => String(n).padStart(2, '0');

            const year = now.getFullYear();
            const hours = pad(now.getHours());
            const minutes = pad(now.getMinutes());
            const seconds = pad(now.getSeconds());

            const { name, ext } = path.parse(sourceFilename);
            const filename = `${year}-${hours}-${minutes}-${seconds}-${name}${ext}`;

            const destination = path.resolve(staticPath, 'images', 'cars');
            const filePath = path.join(destination, filename);

            await fs.mkdir(destination, { recursive: true });

            await fs.copyFile(sourcePath, filePath);

            const { size } = await fs.stat(filePath);

            req.file = {
                fieldname: 'logo',
                originalname: filename,
                encoding: '7bit',
                mimetype: 'image/png',
                destination,
                filename,
                path: filePath,
                size,
            };
        }
        next();
    } catch (error) {
        next(error);
    }
};

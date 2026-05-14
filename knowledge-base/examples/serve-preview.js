const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3001;
const DIRECTORY = __dirname;

const server = http.createServer((req, res) => {
    let filePath = path.join(DIRECTORY, req.url === '/' ? 'tag-all-variations.html' : req.url);

    // 安全检查：确保文件在指定目录内
    if (!filePath.startsWith(DIRECTORY)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }

    // 获取文件扩展名
    const extname = path.extname(filePath).toLowerCase();

    // MIME 类型映射
    const mimeTypes = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'text/javascript',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
        '.ico': 'image/x-icon'
    };

    const contentType = mimeTypes[extname] || 'text/plain';

    // 读取并返回文件
    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404);
                res.end('File not found');
            } else {
                res.writeHead(500);
                res.end('Server error: ' + err.code);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`Tag 组件预览服务器已启动: http://localhost:${PORT}`);
    console.log(`按 Ctrl+C 停止服务器`);
});

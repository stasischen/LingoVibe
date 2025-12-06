// 將 JSON 檔案轉換為 JS 格式的腳本
const fs = require('fs');
const path = require('path');

const jsonFiles = [
    'content/hook/survival/hook_01_survival.json',
    'content/hook/survival/hook_02_airport.json',
    'content/hook/survival/hook_03_taxi.json',
    'content/hook/survival/hook_04_convenience.json',
    'content/hook/survival/hook_05_emergency.json',
    'content/hook/culture/hook_06_kpop.json',
    'content/hook/culture/hook_07_drama.json',
    'content/hook/culture/hook_08_variety.json',
    'content/hook/culture/hook_09_slang.json',
    'content/hook/culture/hook_10_foodie.json'
];

jsonFiles.forEach(filePath => {
    const fullPath = path.join(__dirname, '..', filePath);
    const jsPath = fullPath.replace('.json', '.js');

    try {
        // 讀取 JSON 檔案
        const jsonContent = fs.readFileSync(fullPath, 'utf8');

        // 包裝成 JS 格式
        const jsContent = `window.courseDataCallback(${jsonContent});`;

        // 寫入新的 JS 檔案
        fs.writeFileSync(jsPath, jsContent, 'utf8');

        console.log(`✅ 轉換成功: ${filePath} -> ${filePath.replace('.json', '.js')}`);
    } catch (error) {
        console.error(`❌ 轉換失敗: ${filePath}`, error.message);
    }
});

console.log('\n🎉 轉換完成！');

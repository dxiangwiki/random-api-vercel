export default function handler(request, response) {
  // 设置跨域头，允许 GitHub Pages 请求
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  // 处理 OPTIONS 预检请求
  if (request.method === 'OPTIONS') {
    return response.status(200).end();
  }

  // 获取 URL 参数
  const { min: minStr, max: maxStr, count: countStr } = request.query;

  let min = minStr !== undefined ? Number(minStr) : 0;
  let max = maxStr !== undefined ? Number(maxStr) : 1;
  let count = countStr !== undefined ? Number(countStr) : 1;

  // 简单容错
  if (isNaN(min) || isNaN(max) || isNaN(count)) {
    return response.status(400).json({ error: '参数必须是数字' });
  }
  if (min > max) [min, max] = [max, min];
  if (count < 1) count = 1;

  // 核心生成逻辑
  const generateRandom = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  let result;
  if (countStr !== undefined && count > 1) {
    result = [];
    for (let i = 0; i < count; i++) {
      result.push(generateRandom(min, max));
    }
  } else {
    result = generateRandom(min, max);
  }

  // 返回 JSON
  return response.status(200).json({
    min,
    max,
    count: countStr !== undefined ? count : undefined,
    result
  });
}

/**
 * Siêu Tử Vi - Numerology Engine (Pythagorean)
 */

export const calculateLifePath = (dob) => {
  // dob format: "YYYY-MM-DD"
  const digits = dob.replace(/-/g, '').split('').map(Number);
  let sum = digits.reduce((a, b) => a + b, 0);
  
  while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
    sum = String(sum).split('').reduce((a, b) => Number(a) + Number(b), 0);
  }
  return sum;
};

export const getNumberMeaning = (num) => {
  const meanings = {
    1: "Người tiên phong, độc lập, sáng tạo và có ý chí mạnh mẽ.",
    2: "Người hòa giải, nhạy cảm, hợp tác và có trực giác tốt.",
    3: "Người truyền cảm hứng, sáng tạo, giao tiếp và lạc quan.",
    4: "Người xây dựng, thực tế, kỷ luật và đáng tin cậy.",
    5: "Người yêu tự do, thích nghi, phiêu lưu và đa tài.",
    6: "Người nuôi dưỡng, trách nhiệm, yêu thương và hòa hợp.",
    7: "Người tìm kiếm tri thức, phân tích, nội tâm và tinh thần.",
    8: "Người điều hành, thành công vật chất, quyền lực và công bằng.",
    9: "Người nhân đạo, vị tha, hoàn tất và có tầm nhìn rộng.",
    11: "Bậc thầy tâm linh, trực giác cực cao, truyền cảm hứng.",
    22: "Bậc thầy kiến thiết, biến ước mơ thành hiện thực ở quy mô lớn.",
    33: "Bậc thầy chữa lành, tình yêu vô điều kiện và sự hy sinh cao cả."
  };
  return meanings[num] || "Đang cập nhật...";
};

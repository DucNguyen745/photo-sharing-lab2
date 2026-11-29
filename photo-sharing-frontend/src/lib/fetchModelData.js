/**
 * Địa chỉ backend (photo-sharing-server).
 * Chạy trên máy: "http://localhost:8081/api"
 * Chạy trên CodeSandbox Devbox: thay bằng link cổng 8081 của Devbox, ví dụ
 *   "https://abcd12-8081.csb.app/api"
 */
const BASE_URL = "/api";

/**
 * fetchModel - gửi GET request tới backend và trả về dữ liệu JSON.
 * @param {string} url  Ví dụ "/user/list", "/user/<id>", "/photo/photosOfUser/<id>"
 * @returns {Promise}   Promise chứa dữ liệu JSON
 */
function fetchModel(url) {
  return fetch(BASE_URL + url).then((response) => {
    if (!response.ok) {
      throw new Error(`Lỗi ${response.status} khi gọi ${url}`);
    }
    return response.json();
  });
}

export default fetchModel;

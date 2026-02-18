import { useState } from "react";
import axios from "axios";

// API 設定
const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function Login({ getProducts, setIsAuth }) {
  // 表單輸入 事件處理
  const handleInputChange = (event) => {
    const { name, value } = event.target; //解構取值
    // 更新 input 的 value
    setFormData({
      //覆蓋形式
      ...formData, // 展開 保留原有的值
      [name]: value, //更新 input value
    });
  };

  // input表單資料狀態，
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  // 登入 API
  const onSubmit = async (e) => {
    try {
      e.preventDefault(); //停止 submit 的預設事件
      // 發送登入請求
      const res = await axios.post(`${API_BASE}/admin/signin`, formData);
      const { token, expired } = res.data;
      // 設定 Cookie
      document.cookie = `myToken=${token};expires=${new Date(expired)};`;
      // 將 Token 設定到 axios 的預設 Header，之後所有 API 請求都會自動帶上 Token
      axios.defaults.headers.common["Authorization"] = token;
      // 登入成功要切換畫面
      setIsAuth(true);
      getProducts();
    } catch (err) {
      // 登入失敗
      setIsAuth(false);
      alert(err.response.data.message);
    }
  };

  return (
    <div className="container login">
      <div className="row justify-content-center">
        <h1 className="h3 mb-3 font-weight-normal">請先登入</h1>
        <div className="col-8">
          <form id="form" className="form-signin" onSubmit={(e) => onSubmit(e)}>
            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control"
                name="username"
                placeholder="name@product.com"
                value={formData.username}
                onChange={handleInputChange}
              />
              <label htmlFor="username">Email address</label>
            </div>
            <div className="form-floating">
              <input
                type="password"
                className="form-control"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
              />
              <label htmlFor="password">Password</label>
            </div>
            <button className="btn btn-lg btn-primary w-100 mt-3" type="submit">
              登入
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;

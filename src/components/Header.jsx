import React from "react";
import "../css/Header.css";
import { FaBasketShopping } from "react-icons/fa6";
import { CiLight } from "react-icons/ci";
import { FaMoon } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Badge from "@mui/material/Badge";
import { useDispatch, useSelector } from "react-redux";
import { setDrawer } from "../redux/slices/basketSlice";

function Header({ changeTheme, theme }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { products } = useSelector((store) => store.basket);

  return (
    <div className="header"
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "15px",
        backgroundColor: theme ? "#222" : "#f5f5f5",
        color: theme ? "#fff" : "#000",
        transition: "background-color 0.4s ease-in-out, color 0.4s ease-in-out",
      }}
    >
      {/* Logo Bölümü */}
      <div className="flex-row" onClick={() => navigate("/")}>
        <img className="logo" src="./src/image/logo.png" alt="Shopedia Logo" />
        <p className="logo-text" style={{ fontWeight: "bold", fontSize: "20px" }}>Shopedia</p>
      </div>

      {/* Arama ve İkonlar Bölümü */}
      <div className="flex-row">
        <input
          className="search-input"
          type="text"
          placeholder="Ürün Gir"
          style={{
            backgroundColor: theme ? "#333" : "#fff",
            color: theme ? "#fff" : "#000",
            border: "1px solid #888",
            padding: "8px",
            borderRadius: "5px",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span 
            onClick={changeTheme} 
            style={{ cursor: "pointer", fontSize: "24px", transition: "0.3s" }}>
            {!theme ? <FaMoon color="#f4d03f" /> : <CiLight color="#f39c12" />}
        </span>

          <Badge
            onClick={() => dispatch(setDrawer())}
            badgeContent={products.length}
            color="error"
            style={{ cursor: "pointer" }}
          >
            <FaBasketShopping style={{ fontSize: "24px" }} />
          </Badge>
        </div>
      </div>
    </div>
  );
}

export default Header;
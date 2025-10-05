import React from "react";
import "./Kids.scss";
import kids1 from "../assets/image/kids1.png";
import kids2 from "../assets/image/kids2.png";
import kids3 from "../assets/image/kids3.png";
import kids4 from "../assets/image/kids4.png";
import maks from "../assets/image/maks.png"
import lis from "../assets/image/lis.png"
// import accessories from '../assets/image/accessories.png'


function Kids() {
    return (
        <div className="mega-menu">
            <div className="menu-section">
                <a href=""> <h3>Детям</h3></a>
                <ul>
                    <li>Все бестселлеры</li>
                    <li>Новое в разделе "Одежда"</li>
                    <li>Пуховики и куртки</li>
                    <li>Худи и свитшоты</li>
                    <li>Джинсы</li>
                    <li>Футболки</li>
                    <li>Свитера</li>
                    <li>Джоггеры</li>
                </ul>
            </div>

            <div className="menu-section">
                <h3>Новинки брендов</h3>
                <ul>
                    <li>Adidas</li>
                    <li>New Balance</li>
                    <li>The North Face</li>
                    <li>Nike</li>
                    <li>Carhartt</li>
                    <li>Vans</li>
                    <li>Y-3</li>
                    <li>Supreme</li>
                </ul>
            </div>

            <div className="menu-section">
                <h3>Топ избранных</h3>
                <div className="top-grid">
                    <div className="top-item">
                        <img src={kids1} alt="item1" />
                        <p>Свитшот</p>
                    </div>
                    <div className="top-item">
                        <img src={kids2} alt="item2" />
                        <p>Джинсы</p>
                    </div>
                    <div className="top-item">
                        <img src={kids3} alt="item3" />
                        <p>Футболка</p>
                    </div>
                    <div className="top-item">
                        <img src={kids4} alt="item4" />
                        <p>Худи</p>
                    </div>
                </div>
            </div>
            <div className="menu-section">
                <div className="menu-section large">
                    <h3>Худи и толстовки</h3>
                    <div className="banner">
                        <img className="ban" src={maks} alt="banner" />
                    </div>

                </div>
                <div className="menu-section large">
                    <h3>Худи и толстовки</h3>
                    <div className="banner">
                        <img className="ban" src={lis} alt="banner" />
                    </div>

                </div>
            </div>

        </div>
    );
}

export default Kids;
import React from 'react'
import Header from '../components/Header/Header'
import './About.css'


function About() {
    let About = [
     {
            title: "кровать",
            price: 1400,
            image: "https://el-sozduk.kg/media/images/words/%D1%8F%D0%B3%D0%BE%D0%B4%D0%B0-%D0%B6%D0%B5%D1%80_%D0%B6%D0%B5%D0%BC%D0%B8%D1%88-berry.webp",
            discount:0,
            oldprice: 1700,
            id:1,
        },
          {
            title: "ягода",
            price: 500,
            image: "https://akulovka.com/wa-data/public/shop/img/ext_img/tgCMv5sObkwesAeXh2gC02uzTaoh3NjBhcl9Pjzi8MAiB2Pe17vlnxAZuJItyEpb_9_UGJ-XoZL7rl-0egmjB2ev04jPOLBxrgaHyDeugaX-zsx-ZiNN9pTGYQZxlwOx4kLLQwVQ.png",
            discount:3,
            oldprice: 800,
            id:2,
        },
          {
            title: "zontik",
            price: 500,
            image: "https://vipgalant.ru/assets/uploads/2021/10/zont-muzhskoj-2763-diniya-1-img0.jpg",
            discount:5,
            oldprice: 1000,
            id:3,
        },  {
            title: "tort",
            price: 2700,
            image: "https://recipesblob.oetker.pl/assets/1936a397d7b145a28154d4480bb4d21b/1272x764/czarny-tort-z-kremem-i-malinamijpg.webp",
            discount:0,
            oldprice: 3000,
            id:4,
        },
         {
            title: "tetrad",
            price: 5,
            image: "https://mekka.spb.ru/upload/medialibrary/994/2ed60b325e20fcc87e08781c331e1506.jpg",
            discount:0,
            oldprice:12 ,
            id:5,
        },
         {
            title: "pencil",
            price: 15,
            image: "https://mgstationeryonline.com.my/images/com_hikashop/upload/awp30855_2059823836.jpg",
            discount:0,
            oldprice: 20,
            id:6,
        },
         {
            title: "pen",
            price: 80,
            image: "https://kalem.kg/wp-content/uploads/2021/05/flair.jpg",
            discount:0,
            oldprice: 100,
            id:7,
        },
         {
            title: "lastik",
            price: 5,
            image: "https://double.kg/wp-content/uploads/451f07587fbb11eab2857824af3297d6_49bd431703cb11ec83ee000c29461ad6.jpg",
            discount:0,
            oldprice: 7,
            id:8,
        },  
]
  const ShowAbout = ({ item }) => {
  return (
    <div className={`card1 ${item.card1> 1 ? "green" : "red"}`}>
      <img className="image" src={item.image} alt="" />
      <h3 className="title">{item.title}</h3>

      {item.discount > 0 && (
        <h3 className="discount">{item.discount}%</h3>
      )}

      <h3 className="oldprice">{item.oldprice}</h3>
      <h3 className="price">{item.price}</h3>
    </div>
  );
};

    
  return (
    <div className='product'>
      {ProductList.map((item) => (
        <ShowAbout key={item.id} />
    ))}
    </div>
  )
}


export default About

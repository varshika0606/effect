import React, { useEffect, useState } from 'react'
import Newsitem from './Newsitem';

const News = ({category}) => {
    //Create a state to store the news articles
    const [articles,setArticles] = useState([]);
    
    //Useeffect runs when the category changes
    useEffect(() => {
        //Fetch API url
        fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=64bee3bb58c648c1b6f7398224a49426`)
        .then(res => res.json())
        .then(data => {
            setArticles(data.articles ||[]);
        });
    } , [category]);

  return (
    <div>
        <p>{category}News</p>
        <div style={{display: "grid",
            gridTemplateColumns: "repeat (3 1fr)",
            gap: "15px"
        }}>
       {articles.map((news,index) => (
        <Newsitem  
         key={index}
         title={news.title}
         description={news.description}
         image={news.urlToImage}
         url={news.url}
        />
        ))}
       </div>
    </div>    
  )
}

export default News
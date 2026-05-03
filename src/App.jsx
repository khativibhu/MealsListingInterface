import {useEffect, useState} from "react";


function App() {
  const [meals, setMeals] = useState([]);   //defined a variable named users, of type Array(Object) having default value []

  
  useEffect(()=>{
    
    async function loadData()   //make a function 
    {
const url = 'https://api.freeapi.app/api/v1/public/meals?page=1&limit=10&query=rice';
const options = {method: 'GET', headers: {accept: 'application/json'}};

try {
  const response = await fetch(url, options);
  const data = await response.json();
  console.log(data);

  setMeals(data.data.data);
} catch (error) {
  console.error(error);
}
    }

    loadData();  //call that function immediately

  }, []);


  return (
    <>
      <div>
        <section> 

        {
          meals.map((meal)=>{    //added key to avoid warning
            return (<article key= {meal.idMeal} className = "card">    
              <h2> {meal.strMeal} </h2>
              <img src= {meal.strMealThumb} /> 
            </article> );
          })
        }

        </section>
      </div>
    </>
  )
}

export default App;

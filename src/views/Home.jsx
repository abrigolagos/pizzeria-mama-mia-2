import Header from '../components/Header.jsx'
import CardPizza from '../components/CardPizza.jsx'

const Home = () => {
  return (
    <>
      <Header />

     <main className="container-fluid my-5">
  <div className="row g-4">
    <div className="col-12 col-sm-6 col-lg-4">
      <CardPizza
        name="Pizza Romana"
        price={7500}
        ingredients={['tomate', 'mozzarella', 'orégano']}
        img="https://cdn.pixabay.com/photo/2017/06/29/18/08/pizza-2453482_1280.jpg"
      />
    </div>

    <div className="col-12 col-sm-6 col-lg-4">
      <CardPizza
        name="Pizza Siciliana"
        price={8000}
        ingredients={['cebolla', 'anchoas', 'queso', 'pan rallado']}
        img="https://upload.wikimedia.org/wikipedia/commons/3/33/Sicilian_pizza.jpg"
      />
    </div>

    <div className="col-12 col-sm-6 col-lg-4">
      <CardPizza
        name="Pizza Hawaiana"
        price={7000}
        ingredients={['piña', 'jamón', 'mozzarella']}
        img="https://upload.wikimedia.org/wikipedia/commons/e/e0/Hawaiian_pizza_image.jpg"
      />
    </div>
  </div>
</main>
    </>
  )
}

export default Home

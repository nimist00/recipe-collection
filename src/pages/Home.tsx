import Gallery from "../components/Gallery";

const Home = () => {
    return (
        <main className="page">
            <section className="home-introduction">
                <h1>Welcome to The RecipeBook</h1>

                <p>
                    Discover delicious recipes and find inspiration 
                    for your next meal.
                </p>
            </section>

            <Gallery />
        </main>
    )
}

export default Home;

import data from "@/data/restaurants";
import { notFound } from "next/navigation";
import MenuItem from "@/components/MenuItem/MenuItem";   

export default function RestaurantPage({params}) {
    const restaurant = data.restaurants.find(
        (restaurant) => restaurant.slug === params.slug
    );

    if (!restaurant) {
        notFound();
    }

    return (
        <div className="restaurant-page">
            <img className="restaurant-cover" src={restaurant.image} alt={restaurant.name} />
            <div className="menu-restaurant">
                <div className="title-and-like">
                    <h1>{restaurant.name}</h1>
                    <img src="/icons/Like.svg" alt="liked icon" />
                        
                </div>
                <h2>Entrées</h2>
                <div className="barre"></div>
                    {restaurant.menu.entrées.map((entrée, index) => (
                    <MenuItem key={index} item={entrée} index={index} />
                    ))}
                <h2>Plats</h2>
                <div className="barre"></div>
                    {restaurant.menu.plats.map((plat, index) => (
                    <MenuItem key={index} item={plat} index={index} />
                    ))}
                <h2>Desserts</h2>
                <div className="barre"></div>
                    {restaurant.menu.desserts.map((dessert, index) => (
                    <MenuItem key={index} item={dessert} index={index} />
                    ))}
                    <div className="cta-container">
                        <button className="cta">Commander</button>
                    </div>
            </div>
        </div>
    )
}
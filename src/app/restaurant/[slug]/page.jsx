import {restaurants} from '../../../data/restaurants.json';
import MenuClient from '../../../components/MenuClient/MenuClient';

export default async function MenuPage({ params }) {
  const { slug } = params;

  const restaurant = restaurants.find(
    (r) => r.slug === slug
  );

  if (!restaurant) {
    return <div>Restaurant introuvable</div>;
  }

  return <MenuClient restaurant={restaurant} />;
}
import { Routes, Route } from 'react-router-dom';
import Header from './Header';
import Home from '../../pages/Home';
import SearchResults from '../../pages/SearchResults';
import Categories from '../../pages/Categories';
import CategoryMeals from '../../pages/CategoryMeals';
import MealDetail from '../../pages/MealDetail';

export default function Layout() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/category/:name" element={<CategoryMeals />} />
          <Route path="/meal/:id" element={<MealDetail />} />
        </Routes>
      </main>
    </>
  );
}

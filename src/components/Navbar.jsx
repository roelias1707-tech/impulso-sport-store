import CartWidget from './CartWidget';

function Navbar() {
  const categories = ['Indumentaria', 'Zapatillas', 'Accesorios', 'Entrenamiento'];

  return (
    <header className="navbar">
      <a href="#top" className="navbar-brand">
        Impulso Sport Store
      </a>

      <nav className="navbar-nav" aria-label="Categorías de productos">
        <ul className="navbar-categories">
          {categories.map((category) => (
            <li key={category}>
              <a href={`#${category.toLowerCase()}`}>{category}</a>
            </li>
          ))}
        </ul>
      </nav>

      <CartWidget />
    </header>
  );
}

export default Navbar;
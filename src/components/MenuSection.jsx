import React from 'react';
import './MenuSection.css';

const MenuSection = () => {
  const menuItems = [
    {
      category: 'Panificatie',
      items: [
        { name: 'Pâine Albă', price: '12 RON/kg', ingredients: 'Făină de grâu, apă, drojdie, sare', allergens: 'Făină de grâu, drojdie' },
        { name: 'Pâine Neagră', price: '14 RON/kg', ingredients: 'Făină de grâu, făină de secară, semințe de in, drojdie, sare', allergens: 'Făină de grâu, semințe, drojdie' },
        { name: 'Pâine de Secară', price: '16 RON/kg', ingredients: 'Făină de secară, apă, drojdie, sare, miere', allergens: 'Făină de secară, drojdie' },
        { name: 'Brioșe', price: '3 RON/buc', ingredients: 'Făină de grâu, ouă, lapte, unt, zahăr, drojdie', allergens: 'Făină de grâu, ouă, lapte, drojdie' },
        { name: 'Cornulețe', price: '5 RON/buc', ingredients: 'Făină de grâu, ouă, lapte, gem de căpșuni, zahăr', allergens: 'Făină de grâu, ouă, lapte, gem' },
        { name: 'Cozonac', price: '45 RON/kg', ingredients: 'Făină de grâu, ouă, lapte, zahăr, unt, nucă, drojdie', allergens: 'Făină de grâu, ouă, lapte, nuci, drojdie' }
      ]
    },
    {
      category: 'Patiserie',
      items: [
        { name: 'Plăcintă', price: '8 RON/buc', ingredients: 'Făină de grâu, brânză de vaci, ouă, zahăr, unt', allergens: 'Făină de grâu, ouă, lapte, brânză' },
        { name: 'Ecler', price: '7 RON/buc', ingredients: 'Făină de grâu, ouă, lapte, unt, zahăr, cremă de vanilie', allergens: 'Făină de grâu, ouă, lapte, cremă' },
        { name: 'Tort Amandina', price: '120 RON', ingredients: 'Făină de grâu, ouă, zahăr, unt, ciocolată, nuci, cremă', allergens: 'Făină de grâu, ouă, lapte, nuci, ciocolată' },
        { name: 'Tort Diplomat', price: '140 RON', ingredients: 'Făină de grâu, ouă, zahăr, unt, fructe proaspete, cremă', allergens: 'Făină de grâu, ouă, lapte, fructe' },
        { name: 'Tort de Nuntă', price: 'Preț la comandă', ingredients: 'Făină de grâu, ouă, zahăr, unt, cremă, fructe, decoruri', allergens: 'Variază în funcție de comandă' },
        { name: 'Fursecuri', price: '2 RON/buc', ingredients: 'Făină de grâu, unt, zahăr, ouă, esență de vanilie', allergens: 'Făină de grâu, ouă, lapte, unt' }
      ]
    }
  ];

  return (
    <section id="meniu" className="menu" aria-labelledby="menu-heading">
      <div className="container">
        <h2 id="menu-heading" className="fade-in-up">Meniu</h2>
        <p className="menu-intro fade-in-up animation-delay-1">
          Descoperiți varietatea noastră de produse proaspete, preparate zilnic cu ingrediente de cea mai bună calitate.
        </p>

        <div className="menu-container">
          {menuItems.map((category, catIndex) => (
            <div key={catIndex} className={`menu-category ${catIndex === 0 ? 'fade-in-left animation-delay-2' : 'fade-in-right animation-delay-2'}`}>
              <h3>{category.category}</h3>
              <div className="menu-items" role="list">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className={`menu-item fade-in-up animation-delay-${3 + itemIndex}`} role="listitem">
                    <div className="item-header">
                      <span className="item-name">{item.name}</span>
                      <span className="item-price">{item.price}</span>
                    </div>
                    <p className="item-ingredients">{item.ingredients}</p>
                    <p className="item-allergens"><strong>Alergeni:</strong> {item.allergens}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;